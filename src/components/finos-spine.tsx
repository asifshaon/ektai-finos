import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CHAPTERS, type GlyphKind } from "../lib/finos-chapters";

function Glyph({ kind }: { kind: GlyphKind }) {
  return (
    <g className="glyph-draw text-accent" transform="translate(108 46)">
      {kind === "open" && (
        <path d="M-7 0a7 7 0 1 1 2 5" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "kernel" && (
        <>
          <circle r="3.2" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-7 0h14M0-7v14" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </>
      )}
      {kind === "flow" && (
        <path d="M-6 5 6-5M2-5h4v4" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "layers" && (
        <path d="M-6-4h12M-6 0h12M-6 4h12" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "columns" && (
        <path d="M-4-6v12M4-6v12M-7 6h14" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "loop" && (
        <path d="M0-6a6 6 0 1 1-2 11" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "ledger" && (
        <path d="M-5-6h10v12h-10zM-5-2h10M-5 2h10" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "nodes" && (
        <>
          <circle cx="-5" cy="-3" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="5" cy="-3" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <circle cy="5" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-4-2.4 4-2.4M-4.2-1.8-0.6 4M4.2-1.8 0.6 4" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </>
      )}
      {kind === "shield" && (
        <path d="M0-7 6-4v4c0 3.5-2.4 5.6-6 7-3.6-1.4-6-3.5-6-7v-4z" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "rise" && (
        <path d="M-6 5 0-5 6 1M0-5h5v5" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "globe" && (
        <>
          <circle r="6" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <ellipse rx="2.6" ry="6" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-6 0h12" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </>
      )}
      {kind === "chain" && (
        <>
          <circle cx="-3.5" r="3" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="3.5" r="3" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </>
      )}
      {kind === "key" && (
        <path d="M-2 0a3 3 0 1 1 0.1 0H6M4.5-1.5v3M6-1.5v3" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "link" && (
        <>
          <circle cx="-5" r="2" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="5" r="2" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M-3 0h6" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </>
      )}
      {kind === "bars" && (
        <path d="M-6 4v-3M0 4V-5M6 4V-1" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "book" && (
        <path d="M-6-5h5c2 0 3 1 3 5 0-4 1-5 3-5h5v12h-5c-2 0-3-1-3-3 0 2-1 3-3 3h-5z" fill="none" stroke="currentColor" strokeWidth="1.25" />
      )}
      {kind === "orbit" && (
        <>
          <ellipse rx="7" ry="3" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <ellipse rx="3" ry="7" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <circle r="1.3" fill="currentColor" stroke="none" />
        </>
      )}
      {kind === "close" && <circle r="5" fill="none" stroke="currentColor" strokeWidth="1.25" />}
    </g>
  );
}

function Mark({ kind }: { kind: GlyphKind }) {
  return (
    <svg viewBox="0 0 140 140" className="h-28 w-28 text-fg md:h-36 md:w-36" aria-hidden="true">
      <circle cx="58" cy="74" r="36" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <rect x="98" y="46" width="7" height="58" rx="3.5" className="fill-accent" />
      <circle cx="108" cy="46" r="16" fill="none" stroke="currentColor" strokeWidth="1" className="text-muted" />
      <Glyph key={kind} kind={kind} />
    </svg>
  );
}

function labelFor(kind: ChapterKind, name: string) {
  if (kind === "overture") return "Open";
  if (kind === "coda") return "Close";
  return name;
}

type ChapterKind = (typeof CHAPTERS)[number]["kind"];

function placeWords(local: number) {
  const emitT = 0.34 + Math.min(1, local / 0.72) * 0.66;
  const reach = Math.min(168, window.innerWidth * 0.2);
  const words = CHAPTERS[0] ? document.querySelectorAll<HTMLElement>("[data-emit]") : [];
  words.forEach((el, w) => {
    const side = w % 2 === 0 ? -1 : 1;
    const lane = Math.floor(w / 2);
    const x = side * (10 + emitT * (reach * 0.55 + lane * reach * 0.32));
    const y = (lane - 0.35) * 28;
    el.style.transform = `translate(calc(-50% + ${x}px), ${y}px)`;
    el.style.opacity = "1";
  });
}

export function FinosSpine() {
  const [index, setIndex] = useState(0);
  const [reduce, setReduce] = useState(false);
  const indexRef = useRef(0);
  const localRef = useRef(0);
  const glowRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const stripRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMq = () => setReduce(mq.matches);
    applyMq();
    mq.addEventListener("change", applyMq);
    return () => mq.removeEventListener("change", applyMq);
  }, []);

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const measure = () => {
      const n = CHAPTERS.length;
      const h = window.innerHeight || 1;
      const pos = Math.min(n - 1, Math.max(0, window.scrollY / h));
      const next = Math.min(n - 1, Math.floor(pos + 1e-4));
      const local = pos - next;
      localRef.current = local;
      if (glowRef.current) {
        glowRef.current.style.top = `${(pos / Math.max(1, n - 1)) * 100}%`;
      }
      if (countRef.current) {
        countRef.current.textContent = `${String(next + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      }
      if (next !== indexRef.current) {
        indexRef.current = next;
        setIndex(next);
      } else {
        placeWords(local);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "PageDown" && e.key !== "PageUp") return;
      e.preventDefault();
      const dir = e.key === "ArrowDown" || e.key === "PageDown" ? 1 : -1;
      const next = Math.min(CHAPTERS.length - 1, Math.max(0, indexRef.current + dir));
      window.scrollTo({ top: next * window.innerHeight, behavior: "smooth" });
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduce]);

  useLayoutEffect(() => {
    if (reduce) return;
    placeWords(localRef.current);
    const current = stripRef.current?.querySelector<HTMLElement>("[data-current='true']");
    current?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [index, reduce]);

  const go = (i: number) => {
    const next = Math.min(CHAPTERS.length - 1, Math.max(0, i));
    window.scrollTo({ top: next * window.innerHeight, behavior: "smooth" });
  };

  const chapter = CHAPTERS[index] ?? CHAPTERS[0];

  if (reduce) {
    return (
      <main className="bg-bg text-fg">
        <header className="mx-auto flex max-w-3xl items-baseline justify-between px-6 pt-10">
          <p className="text-sm tracking-wide">EKTAI</p>
          <p className="kicker">FinOS</p>
        </header>
        <div className="mx-auto max-w-3xl px-6 pb-24">
          {CHAPTERS.map((c) => (
            <article key={c.id} className="border-t border-line py-10">
              <p className="kicker">{c.kicker}</p>
              <h2 className="display-name mt-4 text-fg">{c.name}</h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{c.line}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-fg">{c.kernel}</p>
              <p className="mt-4 text-xs tracking-widest text-accent uppercase">{c.emit.join("  ·  ")}</p>
            </article>
          ))}
        </div>
      </main>
    );
  }

  return (
    <>
      <div aria-hidden="true">
        {CHAPTERS.map((c) => (
          <div key={c.id} className="h-screen snap-start snap-always" />
        ))}
      </div>
      <div className="pointer-events-none fixed inset-0 overflow-hidden bg-bg text-fg">
        <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-line" />
        <div ref={glowRef} className="absolute left-1/2 h-16 w-px -translate-x-1/2 bg-accent" style={{ top: "0%" }} />

        <header className="absolute top-0 right-0 left-0 z-10 flex items-center justify-between px-5 py-5 md:px-8">
          <p className="text-sm font-medium tracking-wide">EKTAI</p>
          <span ref={countRef} className="text-xs tracking-widest text-muted tabular-nums">
            01 / {String(CHAPTERS.length).padStart(2, "0")}
          </span>
          <p className="kicker">FinOS</p>
        </header>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-36">
          <div className="relative">
            <Mark kind={chapter.glyph} />
            {chapter.emit.map((word) => (
              <span key={`${chapter.id}-${word}`} data-emit="" className="emit-word" style={{ opacity: 0 }}>
                {word}
              </span>
            ))}
          </div>
          <p className="kicker mt-6">{chapter.kicker}</p>
          <h1 className="display-name mt-3 text-center text-fg">{chapter.name}</h1>
          <p className="mt-5 max-w-md text-center text-base leading-relaxed text-muted">{chapter.line}</p>
          <p className="mt-3 max-w-md text-center text-sm leading-relaxed text-fg">{chapter.kernel}</p>
          <p className="sr-only" aria-live="polite">
            {chapter.name}. {chapter.line} {chapter.kernel}
          </p>
        </div>

        <nav
          ref={stripRef}
          aria-label="Products"
          className="filmstrip pointer-events-auto absolute right-0 bottom-16 left-0 z-10 flex gap-1 overflow-x-auto px-4"
        >
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              type="button"
              data-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
              aria-current={i === index ? "true" : undefined}
              className={
                "min-h-11 shrink-0 px-3 text-xs tracking-wide transition-colors duration-200 " +
                (i === index ? "text-accent" : "text-muted")
              }
            >
              {labelFor(c.kind, c.name)}
            </button>
          ))}
        </nav>

        <footer className="pointer-events-auto absolute right-0 bottom-0 left-0 z-10 flex items-center justify-between px-5 py-3 md:px-8">
          <button
            type="button"
            className="min-h-11 px-2 text-xs tracking-widest text-muted uppercase"
            onClick={() => go(index - 1)}
          >
            Back
          </button>
          <p className="hidden text-xs tracking-widest text-muted uppercase sm:block">Scroll — each product leaves the line</p>
          <button
            type="button"
            className="min-h-11 px-2 text-xs tracking-widest text-accent uppercase active:scale-[0.96]"
            onClick={() => go(index === CHAPTERS.length - 1 ? 0 : index + 1)}
          >
            {index === CHAPTERS.length - 1 ? "Replay" : "Next"}
          </button>
        </footer>
      </div>
    </>
  );
}
