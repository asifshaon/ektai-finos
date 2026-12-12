import type { GlyphKind } from "@/lib/finos-catalog";

function Glyph({ kind }: { kind: GlyphKind }) {
  if (kind === "mark") return null;
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {kind === "flow" && <path d="M-5 4 5-4M1.5-4H5V-0.5" />}
      {kind === "layers" && <path d="M-6-3.5h12M-6 0h12M-6 3.5h12" />}
      {kind === "columns" && <path d="M-3.5-6v10M3.5-6v10M-6.5 5h13" />}
      {kind === "loop" && <path d="M0-5.5a5.5 5.5 0 1 1-1.6 10.2" />}
      {kind === "ledger" && <path d="M-5-6h10v12h-10zM-5-2h10M-5 2h10" />}
      {kind === "nodes" && (
        <>
          <circle cx="-4.5" cy="-3" r="1.5" />
          <circle cx="4.5" cy="-3" r="1.5" />
          <circle cy="4.5" r="1.5" />
          <path d="M-3.2-2.4 3.2-2.4M-3.6-1.8-.6 3.4M3.6-1.8.6 3.4" />
        </>
      )}
      {kind === "shield" && <path d="M0-6.5 5.5-4v3.6c0 3-2.1 5-5.5 6.4C-3.1 4.6-5.5 2.6-5.5-.4V-4z" />}
      {kind === "rise" && <path d="M-6 4.5 0-4.5 6 1.2M0-4.5h4.5V0" />}
      {kind === "globe" && (
        <>
          <circle r="5.5" />
          <ellipse rx="2.3" ry="5.5" />
          <path d="M-5.5 0h11" />
        </>
      )}
      {kind === "chain" && (
        <>
          <circle cx="-3" r="2.7" />
          <circle cx="3" r="2.7" />
        </>
      )}
      {kind === "key" && <path d="M-1.5 0a2.6 2.6 0 1 1 .1 0H5.5M3.8-1.4v2.8M5.5-1.4v2.8" />}
      {kind === "link" && (
        <>
          <circle cx="-4.2" r="1.7" />
          <circle cx="4.2" r="1.7" />
          <path d="M-2.4 0h4.8" />
        </>
      )}
      {kind === "bars" && <path d="M-5.5 4.5v-3.2M0 4.5V-5M5.5 4.5V-1" />}
      {kind === "book" && (
        <path d="M-6-5h4.6c1.6 0 2.6.8 2.6 4.2 0-3.4.9-4.2 2.5-4.2H9v11H3.6c-1.6 0-2.6-.8-2.6-2.6 0 1.8-1 2.6-2.6 2.6H-6z" />
      )}
      {kind === "orbit" && (
        <>
          <ellipse rx="6.5" ry="2.6" />
          <ellipse rx="2.6" ry="6.5" />
        </>
      )}
    </g>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="14" cy="19" r="8" fill="none" stroke="#3ee0c5" strokeWidth="1.6" />
      <rect x="25" y="11" width="3.2" height="16" rx="1.6" fill="#3ee0c5" />
    </svg>
  );
}

export function AppIcon({ kind, className }: { kind: GlyphKind; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="1" y="1" width="62" height="62" rx="16" fill="#101820" stroke="#24302a" />
      <circle cx="27" cy="34" r="12" fill="none" stroke="#3ee0c5" strokeWidth="1.6" />
      <rect x="42" y="22" width="4" height="24" rx="2" fill="#3ee0c5" />
      <g transform="translate(27 34)" className="text-accent">
        <Glyph kind={kind} />
      </g>
    </svg>
  );
}
