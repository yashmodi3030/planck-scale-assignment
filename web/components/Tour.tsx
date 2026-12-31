"use client";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { Setup } from "@/lib/setup";
import { STEPS } from "@/lib/tour";

const GAP = 14;

type Props = { page: RefObject<HTMLDivElement | null>; setup: Setup; step: number; onNext: () => void; onEnd: () => void };

/** Locks the page except the part this step is about, and puts a card beside it. */
export function Tour({ page, setup, step, onNext, onEnd }: Props) {
  const s = STEPS[step];
  const card = useRef<HTMLElement>(null);
  const [missing, setMissing] = useState(false);

  useLayoutEffect(() => {
    const root = page.current!;
    const box = card.current!;
    let frame = 0;
    let scrolled = false;

    const unlock = () => root.querySelectorAll<HTMLElement>("[inert], [data-tour-on]").forEach((e) => { e.inert = false; delete e.dataset.tourOn; });
    const apply = () => {
      const targets = s.targets.flatMap((q) => [...root.querySelectorAll<HTMLElement>(q)]);
      unlock();
      const lock = (parent: Element) => {
        for (const c of parent.children as HTMLCollectionOf<HTMLElement>) {
          if (targets.includes(c)) {
            c.dataset.tourOn = "";
            c.inert = Boolean(s.look);
          } else if (targets.some((t) => c.contains(t))) lock(c);
          else c.inert = true;
        }
      };
      lock(root);
      setMissing(s.targets.length > 0 && !targets.length);

      const sheet = matchMedia("(max-width: 56rem)").matches;
      box.dataset.side = targets.length ? (sheet ? "sheet" : "") : "center";
      if (!targets.length) return;
      const rects = targets.map((t) => t.getBoundingClientRect());
      const left = Math.min(...rects.map((r) => r.left));
      const right = Math.max(...rects.map((r) => r.right));
      let top = Math.min(...rects.map((r) => r.top));
      let bottom = Math.max(...rects.map((r) => r.bottom));
      let room = innerHeight;
      if (sheet) room -= box.offsetHeight;
      else {
        const wide = document.documentElement.clientWidth;
        const need = box.offsetWidth + GAP * 2;
        const side = wide - right >= need ? "right" : left >= need ? "left" : "below";
        box.dataset.side = side;
        const x = side === "right" ? right + GAP : side === "left" ? left - GAP - box.offsetWidth : Math.max(GAP, Math.min(left, wide - need));
        const y = side === "below" ? bottom + GAP : top;
        box.style.left = `${x + scrollX}px`;
        box.style.top = `${y + scrollY}px`;
        top = Math.min(top, y);
        bottom = Math.max(bottom, y + box.offsetHeight);
      }
      if (scrolled) return;
      scrolled = true;
      if (top < 0 || bottom > room)
        scrollTo({ top: top + scrollY - Math.max(GAP, (room - (bottom - top)) / 2), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    const soon = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(apply); };

    apply();
    const added = new MutationObserver(soon); // parts that appear later must be locked too
    added.observe(root, { childList: true, subtree: true });
    const resized = new ResizeObserver(soon);
    resized.observe(root);
    return () => { cancelAnimationFrame(frame); added.disconnect(); resized.disconnect(); unlock(); };
  }, [page, s]);

  useEffect(() => card.current?.focus({ preventScroll: true }), [s]);

  return (
    <aside ref={card} className="tour" role="dialog" aria-labelledby="tour-title" aria-describedby="tour-text" tabIndex={-1}>
      <h2 id="tour-title">{s.title}</h2>
      <p id="tour-text">{s.text(setup)}</p>
      <div className="actions">
        {(s.button || missing) && <button className="button" onClick={onNext}>{s.button ?? "Next"}</button>}
        {step < STEPS.length - 1 && <button className="quiet" onClick={onEnd}>Skip tutorial</button>}
        <span className="count">{step + 1} of {STEPS.length}</span>
      </div>
    </aside>
  );
}
