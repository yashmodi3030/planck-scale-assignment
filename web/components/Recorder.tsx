"use client";
import { useEffect, useRef, useState } from "react";

const LIMIT_SECONDS = 60;
const FORMATS: [mime: string, format: string][] = [["audio/webm", "webm"], ["audio/mp4", "m4a"], ["audio/ogg", "ogg"]];

/** Records a voice note and hands back its words. The person still reads them before anything else happens. */
export function Recorder({ disabled, onText, onError }: { disabled: boolean; onText: (text: string) => void; onError: (error: string, signedOut: boolean) => void }) {
  const [at, setAt] = useState<"idle" | "recording" | "writing">("idle");
  const recorder = useRef<MediaRecorder | null>(null);

  // Leaving the page must switch the microphone off.
  useEffect(() => () => recorder.current?.stream.getTracks().forEach((t) => t.stop()), []);

  const send = async (blob: Blob, format: string) => {
    setAt("writing");
    try {
      const url = await new Promise<string>((ok, no) => {
        const f = new FileReader();
        f.onload = () => ok(String(f.result));
        f.onerror = no;
        f.readAsDataURL(blob);
      });
      const r = await fetch("/api/transcribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ audio: url.slice(url.indexOf(",") + 1), format }) });
      const data = await r.json();
      if (r.ok) onText(data.text);
      else onError(data.error, r.status === 401);
    } catch {
      onError("The recording could not be sent. Check your connection, or type the message.", false);
    }
    setAt("idle");
  };

  const start = async () => {
    const type = typeof MediaRecorder === "undefined" ? undefined : FORMATS.find(([m]) => MediaRecorder.isTypeSupported(m));
    if (!type || !navigator.mediaDevices) return onError("This browser cannot record. Type the message instead.", false);
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return onError("The microphone is blocked. Allow it in the browser's site settings, or type the message.", false);
    }
    const rec = new MediaRecorder(stream, { mimeType: type[0], audioBitsPerSecond: 32_000 });
    const parts: Blob[] = [];
    rec.ondataavailable = (e) => parts.push(e.data);
    const stop = setTimeout(() => rec.state === "recording" && rec.stop(), LIMIT_SECONDS * 1000);
    rec.onstop = () => {
      clearTimeout(stop);
      stream.getTracks().forEach((t) => t.stop());
      void send(new Blob(parts, { type: type[0] }), type[1]);
    };
    recorder.current = rec;
    rec.start();
    setAt("recording");
  };

  return (
    <button type="button" className={`button light ${at === "recording" ? "recording" : ""}`} disabled={disabled || at === "writing"} onClick={() => (at === "recording" ? recorder.current?.stop() : void start())}>
      {at === "idle" ? "Record voice note" : at === "recording" ? "Stop recording" : "Writing it down"}
    </button>
  );
}
