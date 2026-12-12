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

export function Device({ screen }: { screen: Screen }) {
  return (
    <div className="mx-auto w-full max-w-xs">
      <div className="rounded-[2rem] border border-line bg-bg p-3">
        <div className="mb-3 flex items-center justify-between px-2 text-xs tracking-widest text-muted uppercase">
          <span>FinOS</span>
          <span className="h-1 w-10 rounded-full bg-line" />
          <span>Now</span>
        </div>
        <div role="img" aria-label={labelOf(screen)} className="rounded-2xl border border-line bg-surface p-4">
          <ScreenView screen={screen} />
        </div>
      </div>
    </div>
  );
}

function ScreenView({ screen }: { screen: Screen }) {
  if (screen.kind === "pay") {
    return (
      <div>
        <p className="kicker">{screen.state}</p>
        <p className="mt-3 font-display text-4xl tabular-nums text-fg">{screen.amount}</p>
        <p className="mt-2 text-sm text-fg">{screen.party}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{screen.detail}</p>
      </div>
    );
  }
  if (screen.kind === "rows") {
    return (
      <div>
        <p className="text-sm text-fg">{screen.title}</p>
        <div className="mt-2">
          {screen.rows.map((row) => (
            <div key={row.name} className="flex items-baseline justify-between gap-3 border-t border-line py-3">
              <div>
                <p className="text-sm text-fg">{row.name}</p>
                <p className="text-xs text-muted">{row.meta}</p>
              </div>
              <p className="text-sm tabular-nums text-fg">{row.value}</p>
            </div>
          ))}
        </div>
        {screen.foot ? <p className="text-xs leading-relaxed text-muted">{screen.foot}</p> : null}
      </div>
    );
  }
  if (screen.kind === "toggles") {
    return (
      <div>
        <p className="text-sm text-fg">{screen.title}</p>
        <div className="mt-3 space-y-3">
          {screen.rows.map((row) => (
            <div key={row.name} className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-fg">{row.name}</p>
                <p className="text-xs text-muted">{row.detail}</p>
              </div>
              <span
                aria-hidden="true"
                className={
                  "grid h-6 w-10 place-items-center rounded-full border " +
                  (row.on ? "border-accent" : "border-line")
                }
              >
                <span className={"h-3 w-3 rounded-full " + (row.on ? "ml-3 bg-accent" : "mr-3 bg-muted")} />
              </span>
            </div>
          ))}
        </div>
        {screen.foot ? <p className="mt-4 text-xs leading-relaxed text-muted">{screen.foot}</p> : null}
      </div>
    );
  }
  if (screen.kind === "market") {
    return (
      <div>
        <p className="text-sm text-fg">{screen.pair}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-line p-3">
            <p className="text-xs text-muted">Bid</p>
            <p className="mt-1 text-lg tabular-nums text-fg">{screen.bid}</p>
          </div>
          <div className="rounded-xl border border-line p-3">
            <p className="text-xs text-muted">Ask</p>
            <p className="mt-1 text-lg tabular-nums text-fg">{screen.ask}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-fg">Limit {screen.limit}</p>
        <p className="kicker mt-2">{screen.state}</p>
      </div>
    );
  }
  if (screen.kind === "agent") {
    return (
      <div>
        <p className="text-xs text-muted">Ask</p>
        <p className="mt-1 text-sm leading-relaxed text-fg">{screen.ask}</p>
        <p className="mt-4 text-xs text-muted">Plan</p>
        <p className="mt-1 text-sm leading-relaxed text-fg">{screen.plan}</p>
        <p className="mt-4 border-t border-line pt-3 text-sm text-muted">Ceiling {screen.ceiling}</p>
        <p className="kicker mt-2">{screen.state}</p>
      </div>
    );
  }
  if (screen.kind === "split") {
    return (
      <div>
        <p className="text-sm text-fg">{screen.title}</p>
        <div className="mt-4 grid gap-3">
          <div>
            <p className="text-xs text-muted">{screen.leftLabel}</p>
            <p className="mt-1 text-2xl tabular-nums text-fg">{screen.left}</p>
          </div>
          <div>
            <p className="text-xs text-muted">{screen.rightLabel}</p>
            <p className="mt-1 text-2xl tabular-nums text-fg">{screen.right}</p>
          </div>
        </div>
        <p className="kicker mt-4">{screen.state}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{screen.detail}</p>
      </div>
    );
  }
  if (screen.kind === "note") {
    return (
      <div>
        <p className="kicker">{screen.kicker}</p>
        <p className="mt-3 text-sm leading-relaxed text-fg">{screen.body}</p>
        <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">{screen.record}</p>
      </div>
    );
  }
  return (
    <div>
      <p className="text-sm text-fg">{screen.title}</p>
      <div className="mt-2">
        {screen.rows.map((row) => (
          <div key={row.name} className="border-t border-line py-3">
            <p className="text-sm text-fg">{row.name}</p>
            <p className="text-xs text-muted">{row.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
