import { AppLink } from "@/components/os/app-link";
import { Chrome } from "@/components/os/chrome";
import { AppIcon } from "@/components/os/mark";
import { DOCK, GROUPS, KERNEL_PARTS, getProduct, productsIn } from "@/lib/finos-catalog";

export function Desktop() {
  const dock = DOCK.map((id) => getProduct(id)).filter((product) => product != null);

  return (
    <div className="min-h-svh bg-bg text-fg">
      <Chrome />
      <main className="mx-auto max-w-5xl px-5 pt-8 pb-36 md:pt-14">
        <p className="kicker">Operating system</p>
        <h1 className="mt-3 max-w-3xl font-display text-[2.5rem] leading-none tracking-tight text-fg md:text-6xl">
          The operating system for money.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          One identity. Every asset you allow in. Your bank stays your bank. Open an app to see what it does.
        </p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-fg">
          EKTAI FinOS is not a bank, an insurer, or an exchange. Those institutions keep their role. This is the system they can share.
        </p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {KERNEL_PARTS.map((part) => (
            <li key={part.name}>
              <AppLink to="finos" className="block h-full rounded-2xl border border-line bg-surface px-4 py-4">
                <p className="text-sm text-fg">{part.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{part.text}</p>
              </AppLink>
            </li>
          ))}
        </ul>

        <div className="mt-14 space-y-10">
          {GROUPS.map((group) => (
            <section key={group.id} aria-labelledby={`group-${group.id}`}>
              <div className="mb-4 flex items-baseline justify-between gap-4">
                <h2 id={`group-${group.id}`} className="text-sm text-fg">
                  {group.title}
                </h2>
                <p className="text-xs text-muted">{group.note}</p>
              </div>
              <div className="grid grid-cols-4 gap-x-2 gap-y-6 sm:grid-cols-6">
                {productsIn(group.id).map((product) => (
                  <AppLink key={product.id} to={product.id} className="flex flex-col items-center gap-2 text-center">
                    <AppIcon kind={product.glyph} className="h-14 w-14" />
                    <span className="text-xs text-fg">{product.name}</span>
                  </AppLink>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <nav
        aria-label="Dock"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/90 backdrop-blur-md"
      >
        <ul className="mx-auto flex max-w-md items-end justify-around px-3 py-2">
          {dock.map((product) => (
            <li key={product.id}>
              <AppLink to={product.id} className="flex min-h-11 min-w-11 flex-col items-center gap-1 px-2 py-1">
                <AppIcon kind={product.glyph} className="h-11 w-11" />
                <span className="text-xs text-muted">{product.name}</span>
              </AppLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
