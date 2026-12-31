"use client";
export type Ai = { connected: boolean; model: string; manageUrl: string | null };

export function AiConnection({ ai, setupId, onChange }: { setupId: string; ai: Ai | null; onChange: () => Promise<void> }) {
  if (!ai) return <p className="ai">Checking AI connection</p>;
  if (!ai.connected)
    return (
      <p className="ai">
        <a className="button" href={`/api/openrouter/connect?from=${setupId}`}>Connect OpenRouter</a>
      </p>
    );
  return (
    <p className="ai">
      <span className="on">AI connected</span>
      {ai.manageUrl && <a href={ai.manageUrl} target="_blank" rel="noreferrer">Usage and limit</a>}
      <button className="quiet" onClick={async () => { await fetch("/api/openrouter/disconnect", { method: "POST" }); await onChange(); }}>Disconnect</button>
    </p>
  );
}
