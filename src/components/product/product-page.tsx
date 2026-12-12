import { useEffect } from "react";
import { AppLink } from "@/components/os/app-link";
import { Chrome } from "@/components/os/chrome";
import { AppIcon } from "@/components/os/mark";
import { Device } from "@/components/product/screens";
import { productsIn, type Product } from "@/lib/finos-catalog";

export function ProductPage({ product }: { product: Product }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product.id]);

  const related = productsIn(product.group).filter((item) => item.id !== product.id);

  return (
    <div className="min-h-svh bg-bg text-fg">
      <Chrome app={product.name} />
      <main className="mx-auto max-w-5xl px-5 pt-8 pb-20">
        <nav aria-label="On this page" className="flex gap-4 overflow-x-auto text-sm text-muted">
          <a href="#overview" className="shrink-0 py-2">
            Overview
          </a>
          <a href="#features" className="shrink-0 py-2">
            What it does
          </a>
          <a href="#how" className="shrink-0 py-2">
            How it works
          </a>
          <a href="#questions" className="shrink-0 py-2">
            Questions
          </a>
        </nav>

        <section id="overview" className="grid items-center gap-10 pt-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="kicker">{product.kicker}</p>
            <h1 className="mt-3 font-display text-5xl leading-none tracking-tight text-fg md:text-6xl">
              {product.name}
            </h1>
            <p className="mt-5 max-w-xl font-display text-2xl leading-snug text-fg md:text-3xl">{product.headline}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{product.line}</p>
            <p className="mt-4 text-sm text-muted">Who it is for</p>
            <p className="mt-1 text-sm text-fg">{product.forWhom}</p>
            <ul className="mt-6 max-w-md space-y-2">
              {product.outcomes.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-fg">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="#how" className="mt-6 inline-flex min-h-11 items-center text-sm text-accent">
              See how it works
            </a>
          </div>
          <Device screen={product.hero} />
        </section>

        <section id="features" className="pt-8">
          {product.features.map((feature, index) => (
            <article key={feature.question} className="grid items-center gap-8 border-t border-line py-12 lg:grid-cols-2">
              <div className={index % 2 ? "lg:order-2" : ""}>
                <h2 className="font-display text-3xl leading-tight text-fg">{feature.question}</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{feature.text}</p>
              </div>
              <div className={index % 2 ? "lg:order-1" : ""}>
                <Device screen={feature.screen} />
              </div>
            </article>
          ))}
        </section>

        <section id="how" className="border-t border-line py-14">
          <h2 className="font-display text-3xl text-fg">How it works</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-line bg-surface p-4">
                <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-3 text-sm text-fg">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl border-l border-accent pl-4 text-sm leading-relaxed text-fg">
            On the kernel. {product.kernel}
          </p>
        </section>

        <section id="questions" className="border-t border-line py-14">
          <h2 className="font-display text-3xl text-fg">Questions</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {product.faqs.map((faq) => (
              <details key={faq.q} className="py-4">
                <summary className="cursor-pointer text-base text-fg">{faq.q}</summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {related.length > 0 ? (
          <section className="border-t border-line py-14">
            <h2 className="text-sm text-fg">Also in this part of the system</h2>
            <div className="mt-6 flex gap-6 overflow-x-auto">
              {related.map((item) => (
                <AppLink key={item.id} to={item.id} className="flex w-20 shrink-0 flex-col items-center gap-2 text-center">
                  <AppIcon kind={item.glyph} className="h-14 w-14" />
                  <span className="text-xs text-fg">{item.name}</span>
                </AppLink>
              ))}
            </div>
          </section>
        ) : null}

        <footer className="border-t border-line pt-8 text-sm leading-relaxed text-muted">
          EKTAI FinOS is software. It is not a bank, an insurer, or an exchange. Those institutions keep their role.
        </footer>
      </main>
    </div>
  );
}

export function MissingApp() {
  return (
    <div className="min-h-svh bg-bg text-fg">
      <Chrome app="Not installed" />
      <main className="mx-auto max-w-xl px-5 py-16">
        <h1 className="font-display text-4xl text-fg">That app is not on this system.</h1>
        <AppLink to="/" className="mt-6 inline-flex min-h-11 items-center text-sm text-accent">
          Back to the desktop
        </AppLink>
      </main>
    </div>
  );
}
