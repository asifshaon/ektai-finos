import { useEffect, useState } from "react";
import { AppLink } from "@/components/os/app-link";
import { Monogram } from "@/components/os/mark";

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time || "—"}</span>;
}

export function Chrome({ app }: { app?: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-12 items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 backdrop-blur-md">
      <AppLink to="/" className="flex min-h-11 items-center gap-2">
        <Monogram className="h-6 w-6" />
        <span className="text-sm tracking-wide">EKTAI</span>
      </AppLink>
      <p className="truncate text-sm text-muted">{app ?? "FinOS"}</p>
      <div className="flex min-w-16 items-center justify-end gap-3 text-xs text-muted">
        {app ? (
          <AppLink to="/" className="min-h-11 text-accent">
            Desktop
          </AppLink>
        ) : (
          <Clock />
        )}
      </div>
    </header>
  );
}
