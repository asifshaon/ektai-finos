import type { Screen } from "@/lib/finos-catalog";

function labelOf(screen: Screen) {
  switch (screen.kind) {
    case "pay":
      return `${screen.state}. ${screen.amount}. ${screen.party}. ${screen.detail}`;
    case "rows":
      return `${screen.title}. ${screen.rows.map((row) => `${row.name} ${row.value}`).join(", ")}`;
    case "toggles":
      return `${screen.title}. ${screen.rows.map((row) => `${row.name} ${row.on ? "on" : "off"}`).join(", ")}`;
    case "market":
      return `${screen.pair}. Bid ${screen.bid}. Ask ${screen.ask}. Limit ${screen.limit}. ${screen.state}`;
    case "agent":
      return `${screen.state}. Ask: ${screen.ask}. Plan: ${screen.plan}. Ceiling ${screen.ceiling}.`;
    case "split":
      return `${screen.title}. ${screen.leftLabel} ${screen.left}. ${screen.rightLabel} ${screen.right}. ${screen.state}`;
    case "note":
      return `${screen.kicker}. ${screen.body} ${screen.record}`;
    case "services":
      return `${screen.title}. ${screen.rows.map((row) => row.name).join(", ")}`;
  }
}

function payMode(state: string) {
  const value = state.toLowerCase();
  if (value.includes("scan")) return "scan";
  if (value.includes("stop") || value.includes("held") || value.includes("not")) return "stopped";
  if (value.includes("wait")) return "confirm";
  return "done";
}

export function Device({ screen, app = "FinOS" }: { screen: Screen; app?: string }) {
  return (
    <figure className="mx-auto w-full max-w-xs">
      <div className="rounded-3xl border border-line bg-bg p-2">
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          <div className="flex items-center justify-between px-5 pt-3 text-xs text-muted tabular-nums">
            <span>9:41</span>
            <span className="h-4 w-16 rounded-full bg-bg" />
            <span>LTE</span>
          </div>
          <div className="flex items-center justify-between px-5 py-3">
            <span className="text-xs tracking-widest text-muted uppercase">FinOS</span>
            <span className="text-sm text-fg">{app}</span>
            <span className="w-8" />
          </div>
          <div role="img" aria-label={labelOf(screen)} className="min-h-80 px-5 pb-5">
            <ScreenView screen={screen} />
          </div>
          <div className="flex justify-center pb-3">
            <span className="h-1 w-24 rounded-full bg-line" />
          </div>
        </div>
      </div>
    </figure>
  );
}

function ScreenView({ screen }: { screen: Screen }) {
  if (screen.kind === "pay") return <PayScreen screen={screen} />;
  if (screen.kind === "rows") return <RowsScreen screen={screen} />;
  if (screen.kind === "toggles") return <ToggleScreen screen={screen} />;
  if (screen.kind === "market") return <MarketScreen screen={screen} />;
  if (screen.kind === "agent") return <AgentScreen screen={screen} />;
  if (screen.kind === "split") return <SplitScreen screen={screen} />;
  if (screen.kind === "note") return <NoteScreen screen={screen} />;
  return <ServicesScreen screen={screen} />;
}

function PayScreen({ screen }: { screen: Extract<Screen, { kind: "pay" }> }) {
  const mode = payMode(screen.state);
  if (mode === "scan") {
    return (
      <div className="flex flex-col items-center pt-2 text-center">
        <div className="grid h-36 w-36 grid-cols-5 gap-1 rounded-2xl border border-accent p-3">
          {Array.from({ length: 25 }, (_, i) => (
            <span key={i} className={i % 3 === 0 || i % 5 === 0 ? "bg-fg" : "bg-line"} />
          ))}
        </div>
        <p className="kicker mt-5">{screen.state}</p>
        <p className="mt-2 font-display text-4xl tabular-nums text-fg">{screen.amount}</p>
        <p className="mt-1 text-sm text-fg">{screen.party}</p>
        <p className="mt-3 text-xs leading-relaxed text-muted">{screen.detail}</p>
      </div>
    );
  }
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-xs text-accent">
          {screen.party.slice(0, 1)}
        </span>
        <div>
          <p className="text-sm text-fg">{screen.party}</p>
          <p className="text-xs text-muted">{mode === "done" ? "Both sides match" : "Needs you"}</p>
        </div>
      </div>
      <p className="mt-6 font-display text-5xl tabular-nums text-fg">{screen.amount}</p>
      <p className="kicker mt-2">{screen.state}</p>
      <div className="mt-5 flex items-center justify-between rounded-2xl border border-line px-3 py-3">
        <span className="text-xs text-muted">From</span>
        <span className="text-sm text-fg">{mode === "stopped" ? "No allowed path" : "Path chosen"}</span>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">{screen.detail}</p>
      <div
        className={
          "mt-5 rounded-full py-3 text-center text-sm " +
          (mode === "stopped" ? "border border-line text-muted" : mode === "done" ? "bg-accent text-bg" : "border border-accent text-accent")
        }
      >
        {mode === "done" ? "Settled" : mode === "stopped" ? "Stopped" : "Confirm"}
      </div>
    </div>
  );
}

function RowsScreen({ screen }: { screen: Extract<Screen, { kind: "rows" }> }) {
  return (
    <div>
      <p className="text-sm text-fg">{screen.title}</p>
      <div className="mt-3">
        {screen.rows.map((row, index) => (
          <div key={row.name} className="flex items-center justify-between gap-3 border-t border-line py-3">
            <div className="min-w-0">
              <p className="truncate text-sm text-fg">{row.name}</p>
              <p className="text-xs text-muted">{row.meta}</p>
            </div>
            <div className="text-right">
              <p className="text-sm tabular-nums text-fg">{row.value}</p>
              <p className="text-xs text-muted">{["09:14", "11:02", "16:40", "18:05"][index % 4]}</p>
            </div>
          </div>
        ))}
      </div>
      {screen.foot ? <p className="mt-2 text-xs leading-relaxed text-muted">{screen.foot}</p> : null}
    </div>
  );
}

function ToggleScreen({ screen }: { screen: Extract<Screen, { kind: "toggles" }> }) {
  return (
    <div>
      <p className="text-sm text-fg">{screen.title}</p>
      <div className="mt-4 space-y-4">
        {screen.rows.map((row) => (
          <div key={row.name} className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-fg">{row.name}</p>
              <p className="text-xs text-muted">{row.detail}</p>
            </div>
            <span aria-hidden="true" className={"flex h-6 w-11 items-center rounded-full px-1 " + (row.on ? "bg-accent" : "bg-line")}>
              <span className={"h-4 w-4 rounded-full bg-bg " + (row.on ? "ml-auto" : "")} />
            </span>
          </div>
        ))}
      </div>
      {screen.foot ? <p className="mt-5 text-xs leading-relaxed text-muted">{screen.foot}</p> : null}
    </div>
  );
}

function MarketScreen({ screen }: { screen: Extract<Screen, { kind: "market" }> }) {
  return (
    <div>
      <p className="text-xs text-muted">Market</p>
      <p className="mt-1 text-lg text-fg">{screen.pair}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-2xl border border-line p-3">
          <p className="text-xs text-muted">Bid</p>
          <p className="mt-1 text-xl tabular-nums text-fg">{screen.bid}</p>
        </div>
        <div className="rounded-2xl border border-line p-3">
          <p className="text-xs text-muted">Ask</p>
          <p className="mt-1 text-xl tabular-nums text-fg">{screen.ask}</p>
        </div>
      </div>
      <div className="mt-3 rounded-2xl border border-accent px-3 py-3">
        <p className="text-xs text-muted">Your limit</p>
        <p className="mt-1 text-sm text-fg">{screen.limit}</p>
      </div>
      <p className="kicker mt-4">{screen.state}</p>
    </div>
  );
}

function AgentScreen({ screen }: { screen: Extract<Screen, { kind: "agent" }> }) {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-line px-3 py-3">
        <p className="text-xs text-muted">You</p>
        <p className="mt-1 text-sm leading-relaxed text-fg">{screen.ask}</p>
      </div>
      <div className="rounded-2xl border border-line px-3 py-3">
        <p className="text-xs text-muted">Plan</p>
        <p className="mt-1 text-sm leading-relaxed text-fg">{screen.plan}</p>
      </div>
      <div className="flex items-center justify-between rounded-2xl border border-line px-3 py-3">
        <span className="text-xs text-muted">Ceiling</span>
        <span className="text-sm tabular-nums text-fg">{screen.ceiling}</span>
      </div>
      <p className="kicker">{screen.state}</p>
    </div>
  );
}

function SplitScreen({ screen }: { screen: Extract<Screen, { kind: "split" }> }) {
  return (
    <div>
      <p className="text-sm text-fg">{screen.title}</p>
      <div className="mt-4 rounded-2xl border border-line p-3">
        <p className="text-xs text-muted">{screen.leftLabel}</p>
        <p className="mt-1 text-2xl tabular-nums text-fg">{screen.left}</p>
      </div>
      <p className="my-2 text-center text-xs text-muted">allowed route</p>
      <div className="rounded-2xl border border-accent p-3">
        <p className="text-xs text-muted">{screen.rightLabel}</p>
        <p className="mt-1 text-2xl tabular-nums text-fg">{screen.right}</p>
      </div>
      <p className="kicker mt-4">{screen.state}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted">{screen.detail}</p>
    </div>
  );
}

function NoteScreen({ screen }: { screen: Extract<Screen, { kind: "note" }> }) {
  return (
    <div className="pt-4">
      <p className="kicker">{screen.kicker}</p>
      <p className="mt-4 text-lg leading-snug text-fg">{screen.body}</p>
      <p className="mt-6 border-t border-line pt-3 text-xs leading-relaxed text-muted">{screen.record}</p>
    </div>
  );
}

function ServicesScreen({ screen }: { screen: Extract<Screen, { kind: "services" }> }) {
  return (
    <div>
      <p className="text-sm text-fg">{screen.title}</p>
      <div className="mt-3 space-y-2">
        {screen.rows.map((row, index) => (
          <div key={row.name} className="rounded-2xl border border-line px-3 py-3">
            <p className="text-xs text-accent">{String(index + 1).padStart(2, "0")}</p>
            <p className="mt-1 text-sm text-fg">{row.name}</p>
            <p className="text-xs text-muted">{row.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
