import { useEffect } from "react";
import { AppLink } from "@/components/os/app-link";
import { Chrome } from "@/components/os/chrome";
import { AppIcon } from "@/components/os/mark";
import { Device } from "@/components/product/screens";
import { productsIn, type Product, type Screen } from "@/lib/finos-catalog";

const PLAIN: Record<string, { does: string; doesNot: string }> = {
  pay: {
    does: "You name a person or a shop, and an amount. Pay checks that you allowed it, chooses a path, and shows both sides that it settled.",
    doesNot: "You do not pick a wallet, a bank, or a card. If no path is allowed, it stops and tells you why.",
  },
  global: {
    does: "You send an amount to a person in another country. They see the arrival. You see the fee before you confirm.",
    doesNot: "They do not have to learn which network carried it. A mismatched name does not get guessed through.",
  },
  exchange: {
    does: "You watch a price and write the most you will pay, or the least you will sell. Inside that number, an order can fill.",
    doesNot: "The market does not get a blank check. Above your limit, it does not chase.",
  },
  asset: {
    does: "You see cash, gold, funds, and property you allowed FinOS to read, on one picture.",
    doesNot: "Nothing is moved, and the bank or vault still keeps the official record.",
  },
  bank: {
    does: "You connect accounts you already have, and turn on only the pieces FinOS may do: read, show, or move.",
    doesNot: "FinOS does not take the deposit, and it does not become your bank.",
  },
  treasury: {
    does: "A company writes a rule: keep a buffer, and say where the rest may go.",
    doesNot: "A sweep cannot cross the buffer, and an agent cannot rewrite the rule.",
  },
  finverse: {
    does: "A token sits beside cash, on the same person, and moves only if that permission is on.",
    doesNot: "It is not a second login or a second financial life.",
  },
  business: {
    does: "A shop sends invoices, pays people, pays vendors, and sees the cash left.",
    doesNot: "A company payment does not get a private set of rules. It uses the same permission as a person.",
  },
  credit: {
    does: "You see a ceiling built from assets already on the kernel, and you can repay as an ordinary payment.",
    doesNot: "Opening the page is not a loan approval. A lender can still say no.",
  },
  insure: {
    does: "Cover is attached to something you already track. A claim starts on that same thing.",
    doesNot: "FinOS is not the insurer. The insurer still decides.",
  },
  ai: {
    does: "You ask in a sentence. It shows a plan. Inside your ceiling, it can act if you armed it.",
    doesNot: "It cannot raise its own ceiling, and the payment is in your name, not the agent's.",
  },
  learn: {
    does: "Before money moves, you get one or two sentences: the rule, the amount, and whether it fits.",
    doesNot: "It is not a course, and it does not push the payment through while you are still reading.",
  },
  identity: {
    does: "One person or company, and a permission for each use. You can revoke a future use.",
    doesNot: "It does not replace a bank's check, a passport, or a regulator.",
  },
  finos: {
    does: "Identity, permission, the record, and settlement live once. Every app borrows them.",
    doesNot: "FinOS is not a bank, an insurer, or an exchange.",
  },
  connect: {
    does: "A bank, an app, or an agent calls identity, permission, and settlement, and hears what happened once.",
    doesNot: "They do not copy the ledger, and FinOS does not become their product.",
  },
  quantum: {
    does: "The map shows an empty seat, so the system is honest about what is not ready.",
    doesNot: "Nothing is for sale, nothing is claimed, and there is no switch.",
  },
};

export function ProductPage({ product }: { product: Product }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product.id]);

  const related = productsIn(product.group).filter((item) => item.id !== product.id);
  const plain = PLAIN[product.id];
  const shots: { caption: string; text: string; screen: Screen }[] = [
    { caption: "The screen you open", text: product.headline, screen: product.hero },
    ...product.features.map((feature) => ({
      caption: feature.question,
      text: feature.text,
      screen: feature.screen,
    })),
  ];

  return (
    <div className="min-h-svh bg-bg text-fg">
      <Chrome app={product.name} />
      <main>
        <section id="overview" className="mx-auto grid max-w-5xl items-center gap-10 px-5 pt-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="kicker">{product.kicker}</p>
            <h1 className="mt-3 font-display text-5xl leading-none tracking-tight text-fg md:text-7xl">{product.name}</h1>
            <p className="mt-6 max-w-xl font-display text-3xl leading-snug text-fg">{product.headline}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{product.line}</p>
            <p className="mt-4 text-sm text-fg">For {product.forWhom.replace(/^./, (c) => c.toLowerCase())}</p>
          </div>
          <Device screen={product.hero} app={product.name} />
        </section>

        {plain ? (
          <section className="mx-auto grid max-w-5xl gap-4 px-5 py-12 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-surface p-5">
              <p className="kicker">What it does</p>
              <p className="mt-3 text-base leading-relaxed text-fg">{plain.does}</p>
            </div>
            <div className="rounded-3xl border border-line p-5">
              <p className="kicker">What it does not do</p>
              <p className="mt-3 text-base leading-relaxed text-muted">{plain.doesNot}</p>
            </div>
          </section>
        ) : null}

        <section id="screens" className="border-t border-line py-14">
          <div className="mx-auto max-w-5xl px-5">
            <h2 className="font-display text-3xl text-fg md:text-4xl">The screens</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              Each one is a moment in {product.name}. Read the line, then look at the phone.
            </p>
          </div>
          <div className="mt-8 flex gap-4 overflow-x-auto px-5 pb-2">
            {shots.map((shot) => (
              <article key={shot.caption} className="w-72 shrink-0">
                <Device screen={shot.screen} app={product.name} />
                <h3 className="mt-4 text-sm text-fg">{shot.caption}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{shot.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="features" className="mx-auto max-w-5xl px-5">
          {product.features.map((feature, index) => (
            <article key={feature.question} className="grid items-center gap-10 border-t border-line py-14 lg:grid-cols-2">
              <div className={index % 2 ? "lg:order-2" : ""}>
                <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-display text-3xl leading-tight text-fg md:text-4xl">{feature.question}</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{feature.text}</p>
              </div>
              <div className={index % 2 ? "lg:order-1" : ""}>
                <Device screen={feature.screen} app={product.name} />
              </div>
            </article>
          ))}
        </section>

        <section id="how" className="border-t border-line py-14">
          <div className="mx-auto max-w-5xl px-5">
            <h2 className="font-display text-3xl text-fg md:text-4xl">How it works</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">Four steps. The same order every time.</p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {product.steps.map((step, index) => (
                <li key={step.title} className="rounded-3xl border border-line bg-surface p-5">
                  <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
                  <p className="mt-3 text-base text-fg">{step.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-2xl border-l border-accent pl-4 text-base leading-relaxed text-fg">{product.kernel}</p>
          </div>
        </section>

        <section id="questions" className="border-t border-line py-14">
          <div className="mx-auto max-w-5xl px-5">
            <h2 className="font-display text-3xl text-fg">Questions</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {product.faqs.map((faq) => (
                <details key={faq.q} className="py-4">
                  <summary className="cursor-pointer text-base text-fg">{faq.q}</summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="border-t border-line py-14">
            <div className="mx-auto max-w-5xl px-5">
              <h2 className="text-sm text-fg">Other apps in this part of the system</h2>
              <div className="mt-6 flex gap-6 overflow-x-auto">
                {related.map((item) => (
                  <AppLink key={item.id} to={item.id} className="flex w-20 shrink-0 flex-col items-center gap-2 text-center">
                    <AppIcon kind={item.glyph} className="h-14 w-14" />
                    <span className="text-xs text-fg">{item.name}</span>
                  </AppLink>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <footer className="mx-auto max-w-5xl border-t border-line px-5 py-8 text-sm leading-relaxed text-muted">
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
