export type GlyphKind =
  | "open"
  | "kernel"
  | "flow"
  | "layers"
  | "columns"
  | "loop"
  | "ledger"
  | "nodes"
  | "shield"
  | "rise"
  | "globe"
  | "chain"
  | "key"
  | "link"
  | "bars"
  | "book"
  | "orbit"
  | "close";

export type Chapter = {
  id: string;
  kind: "overture" | "product" | "coda";
  name: string;
  kicker: string;
  line: string;
  kernel: string;
  emit: string[];
  glyph: GlyphKind;
};

export const CHAPTERS: Chapter[] = [
  {
    id: "overture",
    kind: "overture",
    name: "Separate rooms",
    kicker: "Before the system",
    line: "A bank, a wallet, a market, an insurer. Money can move between them. It cannot think as one.",
    kernel: "Nothing is shared. Not identity, not risk, not the record of what happened.",
    emit: ["bank", "wallet", "market", "insurer"],
    glyph: "open",
  },
  {
    id: "finos",
    kind: "product",
    name: "FinOS",
    kicker: "The kernel",
    line: "The operating system underneath. Identity, risk, and settlement live here once.",
    kernel: "Every product below borrows them. None of them rebuilds them.",
    emit: ["identity", "risk", "settle", "policy"],
    glyph: "kernel",
  },
  {
    id: "pay",
    kind: "product",
    name: "Pay",
    kicker: "Money in motion",
    line: "Scan, send, or collect. You see that it arrived. You do not pick the rail.",
    kernel: "The kernel chooses the path that is allowed, then settles it.",
    emit: ["scan", "send", "settle", "route"],
    glyph: "flow",
  },
  {
    id: "asset",
    kind: "product",
    name: "Asset",
    kicker: "What you hold",
    line: "Cash, gold, funds, property — one picture. The institutions still keep the records.",
    kernel: "It reads only what you have permitted. It does not merge the accounts.",
    emit: ["cash", "gold", "funds", "property"],
    glyph: "layers",
  },
  {
    id: "bank",
    kind: "product",
    name: "Bank",
    kicker: "The rooms stay",
    line: "Your banks remain your banks. FinOS connects them. It does not pretend to be them.",
    kernel: "A connection, not a charter. The bank still holds the money.",
    emit: ["accounts", "mandates", "statements"],
    glyph: "columns",
  },
  {
    id: "exchange",
    kind: "product",
    name: "Exchange",
    kicker: "Price",
    line: "A market, watched continuously. A trade happens only inside a limit you wrote.",
    kernel: "The kernel can refuse the order. The exchange does not get a blank check.",
    emit: ["bid", "ask", "fill", "limit"],
    glyph: "loop",
  },
  {
    id: "business",
    kind: "product",
    name: "Business",
    kicker: "A company, one line",
    line: "Invoices, payroll, vendors, and cash. The books are a product, not a pile of apps.",
    kernel: "A company payment follows the same policy as a person's.",
    emit: ["invoice", "payroll", "vendors", "cash"],
    glyph: "ledger",
  },
  {
    id: "ai",
    kind: "product",
    name: "AI",
    kicker: "An agent with a ceiling",
    line: "It can plan a payment, a sweep, a hedge. It can act only inside limits you can read.",
    kernel: "Past the mandate, it stops and asks. The act is logged.",
    emit: ["ask", "plan", "limit", "act"],
    glyph: "nodes",
  },
  {
    id: "insure",
    kind: "product",
    name: "Insure",
    kicker: "Cover, next to the thing",
    line: "Protection sits beside the asset it covers. A claim is a workflow, not a second login.",
    kernel: "The asset is already known. Cover is attached to it.",
    emit: ["cover", "claim", "risk"],
    glyph: "shield",
  },
  {
    id: "credit",
    kind: "product",
    name: "Credit",
    kicker: "Already on the kernel",
    line: "A limit drawn from assets and cash you already hold here. No fresh story for a stranger.",
    kernel: "If the asset moves, the limit moves with it.",
    emit: ["score", "limit", "repay"],
    glyph: "rise",
  },
  {
    id: "global",
    kind: "product",
    name: "Global",
    kicker: "Across a border",
    line: "Send on the cheapest honest path. The receiver does not need to know which rail was used.",
    kernel: "Both ends are written down. The corridor is just a route.",
    emit: ["fx", "corridor", "arrive"],
    glyph: "globe",
  },
  {
    id: "finverse",
    kind: "product",
    name: "Finverse",
    kicker: "Digital, not separate",
    line: "Tokens sit next to the rest of the money. Not a second financial life.",
    kernel: "A token is another asset on the same identity.",
    emit: ["token", "wallet", "settle"],
    glyph: "chain",
  },
  {
    id: "identity",
    kind: "product",
    name: "Identity",
    kicker: "One person",
    line: "One identity. Consent travels with you. Each institution still runs its own check.",
    kernel: "Nothing moves until the consent says it may.",
    emit: ["you", "consent", "proof"],
    glyph: "key",
  },
  {
    id: "connect",
    kind: "product",
    name: "Connect",
    kicker: "For other builders",
    line: "Banks, apps, and agents plug into the kernel. They do not copy it.",
    kernel: "They call identity, risk, and settlement. They do not reimplement them.",
    emit: ["api", "event", "partner"],
    glyph: "link",
  },
  {
    id: "treasury",
    kind: "product",
    name: "Treasury",
    kicker: "Cash with a job",
    line: "Idle money moves under rules a treasurer can read. A buffer stays. The rest works.",
    kernel: "A sweep is policy. It cannot cross the buffer.",
    emit: ["idle", "sweep", "buffer"],
    glyph: "bars",
  },
  {
    id: "learn",
    kind: "product",
    name: "Learn",
    kicker: "Before it moves",
    line: "The system says why, in plain language, before a person or an agent commits the money.",
    kernel: "The explanation is part of the record, not a tooltip.",
    emit: ["why", "how", "next"],
    glyph: "book",
  },
  {
    id: "quantum",
    kind: "product",
    name: "Quantum",
    kicker: "Reserved",
    line: "A layer kept open for what finance cannot do yet. Not a product you can buy today.",
    kernel: "The slot is real. The capability is not claimed.",
    emit: ["later", "faster", "deeper"],
    glyph: "orbit",
  },
  {
    id: "coda",
    kind: "coda",
    name: "One identity.",
    kicker: "The whole system",
    line: "Every asset. Not another wallet on the old rooms — the system the rooms share.",
    kernel: "Eighteen names. One corridor.",
    emit: ["pay", "hold", "decide", "trust"],
    glyph: "close",
  },
];
