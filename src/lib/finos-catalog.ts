export type GlyphKind =
  | "mark"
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
  | "orbit";

export type GroupId = "move" | "hold" | "work" | "decide" | "system" | "later";

export type Screen =
  | { kind: "pay"; state: string; amount: string; party: string; detail: string }
  | { kind: "rows"; title: string; rows: { name: string; meta: string; value: string }[]; foot?: string }
  | { kind: "toggles"; title: string; rows: { name: string; detail: string; on: boolean }[]; foot?: string }
  | { kind: "market"; pair: string; bid: string; ask: string; limit: string; state: string }
  | { kind: "agent"; ask: string; plan: string; ceiling: string; state: string }
  | { kind: "split"; title: string; leftLabel: string; left: string; rightLabel: string; right: string; state: string; detail: string }
  | { kind: "note"; kicker: string; body: string; record: string }
  | { kind: "services"; title: string; rows: { name: string; detail: string }[] };

export type Feature = { question: string; text: string; screen: Screen };

export type Product = {
  id: string;
  name: string;
  group: GroupId;
  glyph: GlyphKind;
  kicker: string;
  headline: string;
  line: string;
  forWhom: string;
  outcomes: string[];
  hero: Screen;
  features: Feature[];
  steps: { title: string; text: string }[];
  kernel: string;
  faqs: { q: string; a: string }[];
};

export const GROUPS: { id: GroupId; title: string; note: string }[] = [
  { id: "move", title: "Move", note: "Send, collect, trade" },
  { id: "hold", title: "Hold", note: "What you already have" },
  { id: "work", title: "Work", note: "A shop or a company" },
  { id: "decide", title: "Decide", note: "Help, inside a limit" },
  { id: "system", title: "System", note: "Shared by every app" },
  { id: "later", title: "Later", note: "Not for use today" },
];

export const KERNEL_PARTS = [
  { name: "Identity", text: "One person or one company. Not a new login in every app." },
  { name: "Permission", text: "What is allowed, written so you can read it." },
  { name: "Record", text: "What happened, once. Both sides see the same line." },
  { name: "Settlement", text: "The money arrives on a path that was allowed." },
];

export const DOCK = ["pay", "bank", "identity", "finos"] as const;

export const PRODUCTS: Product[] = [
  {
    id: "pay",
    name: "Pay",
    group: "move",
    glyph: "flow",
    kicker: "Payments",
    headline: "Pay a person or a shop. You don't pick the rail.",
    line: "Scan a code, open a link, or accept a request. You see the amount and who it is for. Pay checks that you allowed it, chooses a path, and both sides see that it settled.",
    forWhom: "People paying, and shops collecting.",
    outcomes: ["Scan, link, or request", "Collect without asking which app", "See the same settled payment"],
    hero: {
      kind: "pay",
      state: "Settled",
      amount: "1,240",
      party: "North Market",
      detail: "The shop was not asked which app you use. Both sides show this payment.",
    },
    features: [
      {
        question: "How do I pay a shop?",
        text: "Point the phone at their code. You see the shop name and the amount before anything moves. Confirm, and the path is chosen for you.",
        screen: {
          kind: "pay",
          state: "Scan to pay",
          amount: "1,240",
          party: "North Market",
          detail: "The code names the shop. You do not type an account number.",
        },
      },
      {
        question: "How do I pay a person?",
        text: "They send a request, or you open their link. The screen is the same: who, how much, and a confirm. There is no list of wallets to choose from.",
        screen: {
          kind: "pay",
          state: "Waiting for you",
          amount: "480",
          party: "Rina Rahman",
          detail: "A request from a person. Confirm, and it settles or it stops.",
        },
      },
      {
        question: "What does the shop see?",
        text: "One list for the day. Each line is a payment that landed, with the time. They do not reconcile three apps at closing.",
        screen: {
          kind: "rows",
          title: "Today, collected",
          rows: [
            { name: "Counter", meta: "Settled", value: "1,240" },
            { name: "Rina Rahman", meta: "Settled", value: "480" },
            { name: "Rider payout", meta: "Settled", value: "220" },
          ],
          foot: "Three ways in. One list out.",
        },
      },
      {
        question: "What if it should not move?",
        text: "If this shop is outside your permission, or there is no allowed path, Pay stops. The amount stays where it was. The reason stays on the screen.",
        screen: {
          kind: "pay",
          state: "Stopped",
          amount: "9,000",
          party: "Unknown shop",
          detail: "This shop is outside the permission you set. Pay did not guess a path.",
        },
      },
    ],
    steps: [
      { title: "Name it", text: "Who is paid, and how much." },
      { title: "Confirm you", text: "Identity and permission are checked." },
      { title: "Use a path", text: "Only a path you already allowed." },
      { title: "One record", text: "Both sides see that it settled." },
    ],
    kernel: "Pay does not keep its own identity. It asks the kernel, then settles.",
    faqs: [
      { q: "Does the shop need my bank?", a: "No. They see the payment, not the account it came from." },
      { q: "Is Pay a wallet?", a: "No. It is the act of paying, on top of accounts you already have." },
      { q: "Can a payment fail?", a: "Yes. If permission or a path is missing, it stops and the reason is kept." },
    ],
  },
  {
    id: "global",
    name: "Global",
    group: "move",
    glyph: "globe",
    kicker: "Across a border",
    headline: "They see the money. Not the corridor.",
    line: "You name the person and the amount. FinOS uses an allowed route. The person receiving it does not need to know which network carried it.",
    forWhom: "Anyone sending money to another country.",
    outcomes: ["Send across a border", "A route is chosen for you", "Both ends are on the record"],
    hero: {
      kind: "split",
      title: "Family transfer",
      leftLabel: "You send",
      left: "40,000 BDT",
      rightLabel: "They receive",
      right: "460 SGD",
      state: "Arrived",
      detail: "The corridor is a route. It is not a second product they have to learn.",
    },
    features: [
      {
        question: "What does the other person see?",
        text: "That the money arrived, and from whom. Not a diagram of banks in the middle.",
        screen: {
          kind: "pay",
          state: "Arrived",
          amount: "460 SGD",
          party: "From you",
          detail: "No rail name. The record is the arrival.",
        },
      },
      {
        question: "Where is the record?",
        text: "Both ends are written once. You can see what left. They can see what landed.",
        screen: {
          kind: "rows",
          title: "Both ends",
          rows: [
            { name: "Sent", meta: "Dhaka", value: "40,000 BDT" },
            { name: "Received", meta: "Singapore", value: "460 SGD" },
            { name: "Fee", meta: "Shown before you confirm", value: "1.2%" },
          ],
        },
      },
      {
        question: "What if the name does not match?",
        text: "It does not go through on a guess. The transfer waits until the person matches.",
        screen: {
          kind: "note",
          kicker: "Held",
          body: "The receiving name does not match the account. Nothing was delivered.",
          record: "Held, not lost. The reason is on the record.",
        },
      },
    ],
    steps: [
      { title: "Who and how much", text: "You set both before anything moves." },
      { title: "See the fee", text: "The cost is shown before you confirm." },
      { title: "Allowed route", text: "A corridor you are permitted to use." },
      { title: "Arrival", text: "They see the money. You see that it landed." },
    ],
    kernel: "Global is a route on the same identity. It does not open a second account.",
    faqs: [
      { q: "Do they need FinOS?", a: "They need a way to receive. They do not need to know which network was used." },
      { q: "Is the fee hidden?", a: "No. It is shown before you confirm." },
      { q: "Can it be reversed after it arrives?", a: "Arrival is the record. A return is a new payment, not a silent undo." },
    ],
  },
  {
    id: "exchange",
    name: "Exchange",
    group: "move",
    glyph: "loop",
    kicker: "Markets",
    headline: "A trade fills only inside your limit.",
    line: "You watch a price. An order can fill only inside a number you wrote. Past that, it does not.",
    forWhom: "Someone who trades, and the person who sets the rules.",
    outcomes: ["See bid and ask", "Set a limit you can read", "Refuse anything outside it"],
    hero: {
      kind: "market",
      pair: "Gold / USD",
      bid: "2,404",
      ask: "2,409",
      limit: "2,410",
      state: "Inside your limit",
    },
    features: [
      {
        question: "Where do I set the ceiling?",
        text: "On the order, in the same place as the price. Not in a settings page you will forget.",
        screen: {
          kind: "market",
          pair: "Buy gold",
          bid: "2,404",
          ask: "2,409",
          limit: "Buy up to 2,410",
          state: "Limit written",
        },
      },
      {
        question: "What happens above it?",
        text: "The order does not fill. The exchange does not get a blank check.",
        screen: {
          kind: "note",
          kicker: "Not filled",
          body: "Ask moved to 2,418. Your limit is 2,410. The order stayed open. It did not chase.",
          record: "Refusal is part of the record.",
        },
      },
      {
        question: "What does a fill look like?",
        text: "A line: what you bought, the price, and that it sat inside the limit.",
        screen: {
          kind: "rows",
          title: "Fill",
          rows: [
            { name: "Gold", meta: "Bought", value: "2,408" },
            { name: "Limit", meta: "You wrote", value: "2,410" },
            { name: "Status", meta: "Inside the limit", value: "Filled" },
          ],
        },
      },
    ],
    steps: [
      { title: "Watch", text: "Bid and ask, in one place." },
      { title: "Write a limit", text: "The highest you will pay, or the lowest you will sell." },
      { title: "Check", text: "The kernel can still refuse the order." },
      { title: "Fill or wait", text: "Inside the number, it can fill. Outside, it does not." },
    ],
    kernel: "The order is checked against permission before it is sent. The market does not hold your identity.",
    faqs: [
      { q: "Does FinOS become the exchange?", a: "No. Exchange is how you reach a market, inside rules you wrote." },
      { q: "Can an agent trade for me?", a: "Only inside a ceiling you can read. Past it, the agent stops." },
      { q: "Is a refused order a failure?", a: "No. It is the limit working." },
    ],
  },
  {
    id: "asset",
    name: "Asset",
    group: "hold",
    glyph: "layers",
    kicker: "What you hold",
    headline: "One picture. The records stay where they are.",
    line: "Cash, gold, funds, property — together, if you allowed FinOS to read them. The bank, the fund, and the vault keep their own books.",
    forWhom: "A person who wants one view without moving the money.",
    outcomes: ["See holdings you allowed", "Hide what you do not", "Leave the official record in place"],
    hero: {
      kind: "rows",
      title: "Holdings",
      rows: [
        { name: "Cash", meta: "Bank, read only", value: "82,400" },
        { name: "Gold", meta: "Visible", value: "12,200" },
        { name: "Fund", meta: "Visible", value: "30,000" },
        { name: "Property", meta: "Hidden by you", value: "—" },
      ],
      foot: "A view. Not a merger of the accounts.",
    },
    features: [
      {
        question: "What can I hide?",
        text: "Anything. If you do not permit it, it does not appear, and other apps cannot use it.",
        screen: {
          kind: "toggles",
          title: "Visible to FinOS",
          rows: [
            { name: "Cash", detail: "Read balance", on: true },
            { name: "Gold", detail: "Read holding", on: true },
            { name: "Property", detail: "Not shared", on: false },
          ],
        },
      },
      {
        question: "Who still owns the record?",
        text: "The institution that already keeps it. Asset does not become the custodian.",
        screen: {
          kind: "note",
          kicker: "Cash",
          body: "82,400 is still on the bank's books. This screen is allowed to read it. It cannot move it.",
          record: "Read is not custody.",
        },
      },
      {
        question: "Why put them on one screen?",
        text: "So a payment, a limit, or an agent can see what you already decided to show — not a story you retell in every app.",
        screen: {
          kind: "rows",
          title: "Used by",
          rows: [
            { name: "Pay", meta: "Can spend cash", value: "On" },
            { name: "Credit", meta: "Can read gold", value: "On" },
            { name: "Exchange", meta: "Property", value: "Off" },
          ],
        },
      },
    ],
    steps: [
      { title: "Connect", text: "Point at an account or a holding." },
      { title: "Choose", text: "Read, hide, or allow an app to use it." },
      { title: "Look", text: "One picture of what you permitted." },
      { title: "Leave it", text: "The official record stays with the institution." },
    ],
    kernel: "Asset reads only what consent allows. It does not merge the accounts into one balance at a bank.",
    faqs: [
      { q: "Does connecting move my money?", a: "No. Connecting lets FinOS read. Moving money is a separate permission." },
      { q: "Can a shop see my gold?", a: "Only if you allowed that shop, that asset, and that use." },
      { q: "What if the bank balance changes?", a: "The picture updates from the bank. FinOS does not keep a second official balance." },
    ],
  },
  {
    id: "bank",
    name: "Bank",
    group: "hold",
    glyph: "columns",
    kicker: "Your banks",
    headline: "Your bank stays your bank.",
    line: "FinOS connects the accounts you choose. It shows balances, statements, and the mandates you set. It does not take the deposit.",
    forWhom: "People and companies who already have accounts.",
    outcomes: ["See accounts you connect", "Set what FinOS may do", "Leave the deposit at the bank"],
    hero: {
      kind: "toggles",
      title: "City Bank",
      rows: [
        { name: "Read statements", detail: "Balances and history", on: true },
        { name: "Show in Asset", detail: "Visible on the picture", on: true },
        { name: "Move money", detail: "Off until you say so", on: false },
      ],
      foot: "The deposit stays at City Bank.",
    },
    features: [
      {
        question: "Which accounts can I connect?",
        text: "The ones you already hold. Two banks stay two banks. FinOS does not fold them into a new charter.",
        screen: {
          kind: "rows",
          title: "Connected",
          rows: [
            { name: "City Bank", meta: "Personal", value: "82,400" },
            { name: "Eastern Bank", meta: "Shop", value: "14,900" },
          ],
          foot: "Two institutions. Two records.",
        },
      },
      {
        question: "What is a mandate?",
        text: "A sentence you can turn off: read, show, or move. Move stays off until you turn it on.",
        screen: {
          kind: "toggles",
          title: "Eastern Bank",
          rows: [
            { name: "Read", detail: "Shop balance", on: true },
            { name: "Pay vendors", detail: "Under 30,000", on: true },
            { name: "Payroll", detail: "Not allowed", on: false },
          ],
        },
      },
      {
        question: "Who holds the money?",
        text: "The bank. If FinOS is unavailable, the deposit is still there. This connection is not the account.",
        screen: {
          kind: "note",
          kicker: "Not a bank",
          body: "EKTAI FinOS does not take deposits and does not replace your bank's licence.",
          record: "A connection. Not a charter.",
        },
      },
    ],
    steps: [
      { title: "Connect", text: "An account you already have." },
      { title: "Read the mandate", text: "What this connection may do." },
      { title: "Turn pieces on", text: "Read, show, or move. Separately." },
      { title: "Turn them off", text: "The account remains at the bank." },
    ],
    kernel: "Bank is a connection. Identity and permission live on the kernel. The balance lives at the bank.",
    faqs: [
      { q: "Is my money moved into FinOS?", a: "No. The bank still holds it." },
      { q: "Can I disconnect?", a: "Yes. Disconnecting removes the connection. It does not close the bank account." },
      { q: "Does the bank still verify me?", a: "Yes. FinOS does not replace the bank's own check." },
    ],
  },
  {
    id: "treasury",
    name: "Treasury",
    group: "hold",
    glyph: "bars",
    kicker: "Company cash",
    headline: "Idle cash can move. The buffer cannot.",
    line: "A treasurer writes a rule: keep enough for the week, and say what may happen to the rest. The sweep stops at that line.",
    forWhom: "A company with money sitting still.",
    outcomes: ["See cash that is idle", "Write a rule you can read", "Keep a buffer the sweep cannot cross"],
    hero: {
      kind: "rows",
      title: "This week",
      rows: [
        { name: "Cash", meta: "Operating", value: "240,000" },
        { name: "Buffer", meta: "Do not cross", value: "80,000" },
        { name: "May move", meta: "Above the buffer", value: "160,000" },
      ],
      foot: "A sweep is a rule. Not a surprise.",
    },
    features: [
      {
        question: "What does the rule say?",
        text: "In one sentence: keep 80,000. The rest may move to a place you already allowed.",
        screen: {
          kind: "note",
          kicker: "Rule",
          body: "Keep 80,000 in the operating account. Move the rest to the fund you connected. Never on a Friday.",
          record: "The rule is stored with the company, not in a spreadsheet.",
        },
      },
      {
        question: "What if the sweep would cross the buffer?",
        text: "It does not run. You see the stop, not a repaired balance the next morning.",
        screen: {
          kind: "note",
          kicker: "Stopped",
          body: "A sweep of 180,000 would leave 60,000. The buffer is 80,000. It did not run.",
          record: "Stopped before the money moved.",
        },
      },
      {
        question: "Who can change the rule?",
        text: "A person with that permission. An agent can propose a sweep. It cannot rewrite the buffer.",
        screen: {
          kind: "toggles",
          title: "Who may act",
          rows: [
            { name: "Treasurer", detail: "Edit the rule", on: true },
            { name: "Agent", detail: "Propose only", on: true },
            { name: "Agent edits buffer", detail: "Never", on: false },
          ],
        },
      },
    ],
    steps: [
      { title: "See idle cash", text: "What is not needed for the bills you already know." },
      { title: "Set a buffer", text: "The amount that must stay." },
      { title: "Name a destination", text: "Only a place you connected." },
      { title: "Run or stop", text: "The sweep runs inside the rule, or it does not run." },
    ],
    kernel: "A sweep is permission plus a number. Treasury does not invent a second policy.",
    faqs: [
      { q: "Is this an investment product?", a: "No. It moves cash you already hold, to a place you already allowed." },
      { q: "Can it empty the account?", a: "Not past the buffer. That is the point of the buffer." },
      { q: "Does it run by itself?", a: "Only on the rule you wrote. You can turn the rule off." },
    ],
  },
  {
    id: "finverse",
    name: "Finverse",
    group: "hold",
    glyph: "chain",
    kicker: "Digital assets",
    headline: "A token sits next to the rest of your money.",
    line: "Same person. Same permission. A token is another asset, not a second financial life with a second login.",
    forWhom: "Someone who holds tokens and also ordinary money.",
    outcomes: ["See tokens beside cash", "Use the same identity", "Move them only with permission"],
    hero: {
      kind: "rows",
      title: "Same picture",
      rows: [
        { name: "Cash", meta: "Bank", value: "82,400" },
        { name: "Token", meta: "Wallet you connected", value: "1,200" },
        { name: "Gold", meta: "Visible", value: "12,200" },
      ],
      foot: "One person. Not two financial lives.",
    },
    features: [
      {
        question: "Is the wallet a new identity?",
        text: "No. You connect it to the identity you already have. Revoke it, and the apps lose that read.",
        screen: {
          kind: "toggles",
          title: "Token wallet",
          rows: [
            { name: "Same identity", detail: "Attached to you", on: true },
            { name: "Show in Asset", detail: "On the picture", on: true },
            { name: "Allow transfers", detail: "Off", on: false },
          ],
        },
      },
      {
        question: "Can I send it like any other payment?",
        text: "Only if permission for tokens is on. Otherwise the transfer stops, the same way a bank payment would.",
        screen: {
          kind: "note",
          kicker: "Stopped",
          body: "Token transfers are off. Finverse did not send it through a side door.",
          record: "Same rule as cash. A different asset.",
        },
      },
      {
        question: "Who keeps the token?",
        text: "The wallet you connected. Finverse shows it and, if you allow, moves it. It does not silently custody it.",
        screen: {
          kind: "note",
          kicker: "Custody",
          body: "The token remains in the wallet you named. This screen is the view and the rule.",
          record: "A view is not custody.",
        },
      },
    ],
    steps: [
      { title: "Connect the wallet", text: "To the identity you already use." },
      { title: "Choose a read", text: "Show it, or keep it off the picture." },
      { title: "Choose a move", text: "Transfers are a separate switch." },
      { title: "Use the same record", text: "A token movement is written like any other." },
    ],
    kernel: "A token is another asset on the same identity. It does not get its own policy language.",
    faqs: [
      { q: "Do I need a second app?", a: "No. It is an asset type inside FinOS, not a separate life." },
      { q: "Are tokens treated as cash?", a: "They sit beside cash. They move only if that permission is on." },
      { q: "Does FinOS hold the keys?", a: "Only if you explicitly place them there. Connecting is not the same as handing over keys." },
    ],
  },
  {
    id: "business",
    name: "Business",
    group: "work",
    glyph: "ledger",
    kicker: "A company",
    headline: "Invoices, payroll, and the cash left.",
    line: "A shop or a company runs on one line. A company payment follows the same permission as a person's.",
    forWhom: "A shop, a delivery business, or a company.",
    outcomes: ["Send an invoice and see it paid", "Pay people you employ", "See vendors and cash left"],
    hero: {
      kind: "rows",
      title: "Open",
      rows: [
        { name: "INV-104", meta: "North Market", value: "Due" },
        { name: "INV-105", meta: "City clinic", value: "Paid" },
        { name: "Payroll", meta: "Friday", value: "3 people" },
      ],
      foot: "The books are the product. Not a pile of apps.",
    },
    features: [
      {
        question: "What is an invoice here?",
        text: "A bill you send. When it is paid, it is the same payment record, not a tick you type in later.",
        screen: {
          kind: "pay",
          state: "Paid",
          amount: "6,400",
          party: "INV-105 · City clinic",
          detail: "The invoice and the payment are one record.",
        },
      },
      {
        question: "How does payroll work?",
        text: "People you have already named, amounts you have already allowed. It does not become a private exception.",
        screen: {
          kind: "rows",
          title: "Friday",
          rows: [
            { name: "Mina", meta: "Rider", value: "8,000" },
            { name: "Arif", meta: "Counter", value: "12,000" },
            { name: "Shop", meta: "Cash after", value: "14,900" },
          ],
        },
      },
      {
        question: "What about vendors?",
        text: "A vendor is a person or a company you pay, inside a ceiling. Above it, the payment waits.",
        screen: {
          kind: "note",
          kicker: "Vendor ceiling",
          body: "This vendor can be paid up to 30,000 without a second approval. 42,000 is waiting.",
          record: "Waiting is visible. It is not lost in a chat.",
        },
      },
    ],
    steps: [
      { title: "The company", text: "One identity for the shop or the firm." },
      { title: "The bill", text: "An invoice that can be paid in Pay." },
      { title: "The people", text: "Payroll under the same permission." },
      { title: "The cash", text: "What is left, after those movements." },
    ],
    kernel: "A company payment uses the same identity, permission, and record as a person's.",
    faqs: [
      { q: "Is this accounting software?", a: "It is the money line: invoices, payroll, vendors, and cash. It is not a replacement for a full ledger package if you need one." },
      { q: "Can a rider be paid from the shop?", a: "Yes, if the company mandate allows that payment." },
      { q: "Does a customer need an account?", a: "They need a way to pay. They do not need to join your books." },
    ],
  },
  {
    id: "credit",
    name: "Credit",
    group: "work",
    glyph: "rise",
    kicker: "A limit",
    headline: "A limit from what you already hold.",
    line: "Drawn from assets and cash already on the kernel. Not a new story told to a stranger. If the asset moves, the limit can move. This is not a promise of approval.",
    forWhom: "A person or a company that wants a limit without starting from zero.",
    outcomes: ["See a limit from known assets", "Watch it move when they move", "Repay as an ordinary payment"],
    hero: {
      kind: "rows",
      title: "Limit",
      rows: [
        { name: "From cash", meta: "Readable", value: "20,000" },
        { name: "From gold", meta: "Readable", value: "30,000" },
        { name: "Used", meta: "Nothing drawn", value: "0" },
      ],
      foot: "A number the kernel can see. Not an approval.",
    },
    features: [
      {
        question: "What is this number?",
        text: "The most that could be drawn from assets you already allowed Credit to read. It is a ceiling, not an offer you have accepted.",
        screen: {
          kind: "note",
          kicker: "Not an approval",
          body: "50,000 is visible because cash and gold are. Nobody has lent it yet.",
          record: "A limit you can see. A loan is a separate step.",
        },
      },
      {
        question: "What if the gold is sold?",
        text: "The part of the limit that depended on it comes down. The screen does not keep yesterday's number.",
        screen: {
          kind: "rows",
          title: "After the sale",
          rows: [
            { name: "Gold", meta: "No longer held", value: "0" },
            { name: "Limit", meta: "Cash only", value: "20,000" },
          ],
        },
      },
      {
        question: "How do I repay?",
        text: "As a payment. Same permission, same record. Not a second login at a lender's site.",
        screen: {
          kind: "pay",
          state: "Repaid",
          amount: "4,000",
          party: "Credit balance",
          detail: "Repayment is a payment. It is written once.",
        },
      },
    ],
    steps: [
      { title: "Read what is allowed", text: "Only assets you already shared with Credit." },
      { title: "Show the ceiling", text: "A number, and what it is made of." },
      { title: "Draw, if you choose", text: "A draw is a decision. The ceiling is not." },
      { title: "Repay in Pay", text: "The way back is an ordinary payment." },
    ],
    kernel: "Credit reads the same assets and the same record. It does not keep a hidden second ledger.",
    faqs: [
      { q: "Am I approved for a loan by opening this?", a: "No. You are looking at a limit the system can calculate. A loan is a further step, with its own yes." },
      { q: "Does this replace a bank's credit check?", a: "No. A lender can still refuse. This only stops you retelling assets the kernel already knows." },
      { q: "Can the limit rise without me noticing?", a: "You see what it is made of. If an asset appears, you can see that too." },
    ],
  },
  {
    id: "insure",
    name: "Insure",
    group: "work",
    glyph: "shield",
    kicker: "Cover",
    headline: "Cover sits on the thing it protects.",
    line: "Protection is attached to an asset you already hold here. A claim is a step in the same system. The insurer still insures.",
    forWhom: "A person or a business protecting something they already track.",
    outcomes: ["Attach cover to an asset", "Start a claim without a second login", "Leave the decision with the insurer"],
    hero: {
      kind: "rows",
      title: "Shipment 18",
      rows: [
        { name: "Asset", meta: "Known on the kernel", value: "Attached" },
        { name: "Cover", meta: "Transit", value: "On" },
        { name: "Claim", meta: "None open", value: "—" },
      ],
      foot: "The cover knows the shipment. You do not retype it.",
    },
    features: [
      {
        question: "What can I attach cover to?",
        text: "Something Asset already knows: a shipment, a device, a shop's stock. Cover is a layer, not a new inventory.",
        screen: {
          kind: "note",
          kicker: "Attached",
          body: "Transit cover is on Shipment 18. The route and the value came from the shipment, not from a form.",
          record: "Attached to the asset.",
        },
      },
      {
        question: "How does a claim start?",
        text: "As a step on that asset. What happened, when, and what you are asking. The insurer still decides.",
        screen: {
          kind: "rows",
          title: "Claim",
          rows: [
            { name: "Shipment 18", meta: "Damaged on arrival", value: "Open" },
            { name: "Asked", meta: "Repair", value: "2,200" },
            { name: "Insurer", meta: "Decides", value: "Pending" },
          ],
        },
      },
      {
        question: "Does FinOS pay the claim?",
        text: "No. FinOS keeps the workflow and the record. The insurer accepts, refuses, or asks for more.",
        screen: {
          kind: "note",
          kicker: "Not the insurer",
          body: "FinOS is not the insurer. A claim here is the file. The decision stays with the insurer.",
          record: "The decision is written back onto the same asset.",
        },
      },
    ],
    steps: [
      { title: "Pick the thing", text: "An asset already on the kernel." },
      { title: "Attach cover", text: "The policy sits beside it." },
      { title: "If something happens", text: "Open a claim on that asset." },
      { title: "Their decision", text: "The insurer answers. The answer is kept." },
    ],
    kernel: "The asset is already known. Insure does not ask you to create it again.",
    faqs: [
      { q: "Are you the insurance company?", a: "No. Cover is arranged with an insurer. FinOS is where it sits and where a claim is filed." },
      { q: "What if there is no asset yet?", a: "Then there is nothing to attach cover to. Add the asset first." },
      { q: "Who sees the claim?", a: "You, and the insurer you attached. Not every app on the desktop." },
    ],
  },
  {
    id: "ai",
    name: "AI",
    group: "decide",
    glyph: "nodes",
    kicker: "An agent",
    headline: "It can propose. It cannot pass the ceiling.",
    line: "Ask it to plan a payment, a sweep, or a hedge. It acts only inside a limit you can read. Past that, it stops and asks. The act is logged.",
    forWhom: "A person or a treasurer who wants help, not a surprise.",
    outcomes: ["Ask in plain language", "Read the plan before it acts", "Stop anything past the ceiling"],
    hero: {
      kind: "agent",
      ask: "Move idle cash onto the buffer rule.",
      plan: "Sweep 24,000 to the fund.",
      ceiling: "20,000",
      state: "Stopped. This is past the ceiling.",
    },
    features: [
      {
        question: "What can I ask?",
        text: "A payment, a sweep, a hedge, or a question about what you hold. The answer is a plan, not a silent movement.",
        screen: {
          kind: "agent",
          ask: "Pay the open vendor invoice.",
          plan: "Pay INV-104, 6,400, from the shop account.",
          ceiling: "30,000",
          state: "Inside the ceiling. Waiting for you.",
        },
      },
      {
        question: "What gets written down?",
        text: "The ask, the plan, whether it ran, and why it stopped. Not a chat that disappears.",
        screen: {
          kind: "rows",
          title: "Log",
          rows: [
            { name: "Ask", meta: "Idle cash", value: "Today" },
            { name: "Plan", meta: "Sweep 24,000", value: "Stopped" },
            { name: "Reason", meta: "Ceiling 20,000", value: "Kept" },
          ],
        },
      },
      {
        question: "Can it raise its own ceiling?",
        text: "No. The ceiling is yours. The agent can ask you to change it. It cannot change it.",
        screen: {
          kind: "toggles",
          title: "This agent",
          rows: [
            { name: "Propose", detail: "Always", on: true },
            { name: "Act under 20,000", detail: "If you armed it", on: true },
            { name: "Edit the ceiling", detail: "Never", on: false },
          ],
        },
      },
    ],
    steps: [
      { title: "Ask", text: "In a sentence." },
      { title: "Read the plan", text: "What it wants to do, and with which account." },
      { title: "Compare the ceiling", text: "Over it, the agent stops." },
      { title: "Act or decline", text: "You confirm. The log keeps both." },
    ],
    kernel: "The agent uses your identity and your permission. It does not get an identity of its own.",
    faqs: [
      { q: "Can it pay while I am asleep?", a: "Only if you armed it for amounts inside a ceiling. Anything over that waits." },
      { q: "Is the chat the record?", a: "No. The plan and the result are the record. The chat is how you ask." },
      { q: "Whose name is on the payment?", a: "Yours, or the company's. Never the agent's." },
    ],
  },
  {
    id: "learn",
    name: "Learn",
    group: "decide",
    glyph: "book",
    kicker: "Before it moves",
    headline: "It says why, before the money moves.",
    line: "Plain language, on the decision. Not a help article off to the side. The explanation is kept with the record.",
    forWhom: "Anyone about to confirm a movement, especially someone new to it.",
    outcomes: ["Read why, in a sentence", "See which rule was used", "Keep that explanation"],
    hero: {
      kind: "note",
      kicker: "Before you confirm",
      body: "This invoice is due, and the shop mandate allows vendor payments under 30,000. This one is 6,400.",
      record: "That sentence stays on the payment.",
    },
    features: [
      {
        question: "What does 'why' look like?",
        text: "One or two sentences. The rule, the amount, and whether it fits. No diagram of the company.",
        screen: {
          kind: "note",
          kicker: "Why",
          body: "Payroll is allowed on Fridays for named staff. Mina is named. Today is Friday. 8,000 is inside the pay band.",
          record: "Why is part of the payment.",
        },
      },
      {
        question: "What if I do not understand it?",
        text: "You do not confirm. Learn does not push the money through while you are still reading.",
        screen: {
          kind: "note",
          kicker: "Not confirmed",
          body: "You closed the explanation. The payment is still waiting. Nothing moved.",
          record: "Unread is not consent.",
        },
      },
      {
        question: "Where does the sentence live?",
        text: "On the record, next to the amount. Later, you can open the payment and still see why it was allowed.",
        screen: {
          kind: "rows",
          title: "INV-105",
          rows: [
            { name: "Amount", meta: "Paid", value: "6,400" },
            { name: "Rule", meta: "Vendors under 30,000", value: "Fit" },
            { name: "Why", meta: "Kept", value: "On the record" },
          ],
        },
      },
    ],
    steps: [
      { title: "A movement is proposed", text: "By you, a colleague, or an agent." },
      { title: "Learn writes why", text: "The rule and the amount, in words." },
      { title: "You read it", text: "Confirm is after that, not before." },
      { title: "It is kept", text: "The sentence stays with the record." },
    ],
    kernel: "Understanding is part of the ledger. It is not a tooltip.",
    faqs: [
      { q: "Is this a course?", a: "No. It is the explanation attached to a real decision." },
      { q: "Can I turn the explanation off?", a: "You can skip reading. You should not have to hunt for it. The sentence is still stored." },
      { q: "Does it replace advice?", a: "No. It says which rule matched. It does not tell you what you ought to want." },
    ],
  },
  {
    id: "identity",
    name: "Identity",
    group: "system",
    glyph: "key",
    kicker: "One person",
    headline: "One identity. Consent that travels.",
    line: "You are not a new person in every app. You say what may be read or done. A bank can still run its own check.",
    forWhom: "Every person and every company on FinOS.",
    outcomes: ["One identity across the apps", "Consent you can revoke", "Their check, still theirs"],
    hero: {
      kind: "toggles",
      title: "You",
      rows: [
        { name: "Pay", detail: "May pay shops you name", on: true },
        { name: "Asset", detail: "May read cash and gold", on: true },
        { name: "Credit", detail: "May read gold", on: false },
      ],
      foot: "Nothing moves until consent says it may.",
    },
    features: [
      {
        question: "What is shared with a shop?",
        text: "That the payment is yours, if you allowed that. Not your history, not your other accounts.",
        screen: {
          kind: "note",
          kicker: "North Market",
          body: "This shop can see that you paid 1,240. It cannot see your gold, your bank, or last month.",
          record: "Consent is specific. Not a master switch.",
        },
      },
      {
        question: "Can a bank still verify me?",
        text: "Yes. Identity here does not replace a bank's check, a regulator, or a passport office.",
        screen: {
          kind: "note",
          kicker: "Their check",
          body: "City Bank still runs its own verification. FinOS does not tell the bank to skip it.",
          record: "One identity is not a waiver.",
        },
      },
      {
        question: "What happens when I revoke?",
        text: "The app loses that permission immediately. Past payments stay on the record. Future ones stop.",
        screen: {
          kind: "toggles",
          title: "Revoked",
          rows: [
            { name: "Credit reads gold", detail: "Off as of now", on: false },
            { name: "Past repayments", detail: "Remain on the record", on: true },
          ],
        },
      },
    ],
    steps: [
      { title: "You", text: "A person or a company. One record of who." },
      { title: "A permission", text: "An app, a use, and a limit." },
      { title: "Use", text: "Other apps ask. They do not copy your identity." },
      { title: "Revoke", text: "Future use stops. History remains." },
    ],
    kernel: "Identity is the kernel. Every app borrows it. None of them invents a second you.",
    faqs: [
      { q: "Is this a government ID?", a: "No. It is how FinOS knows you across its apps. Official identity stays with the issuer." },
      { q: "Can two companies share a person?", a: "Only the pieces that person allowed each of them." },
      { q: "What if I lose access?", a: "Recovery is a checked process, not a reset that throws the record away." },
    ],
  },
  {
    id: "finos",
    name: "FinOS",
    group: "system",
    glyph: "mark",
    kicker: "The kernel",
    headline: "The system under the apps.",
    line: "Identity, permission, the record, and settlement live here once. Pay, Bank, Treasury, and the rest borrow them. None of them rebuilds them.",
    forWhom: "Everyone using an app on this desktop.",
    outcomes: ["One identity for every app", "One place permission is written", "One record of what happened"],
    hero: {
      kind: "services",
      title: "Kernel",
      rows: [
        { name: "Identity", detail: "Who is asking." },
        { name: "Permission", detail: "What they may do." },
        { name: "Record", detail: "What already happened." },
        { name: "Settlement", detail: "How allowed money arrives." },
      ],
    },
    features: [
      {
        question: "What do the apps borrow?",
        text: "The same four parts. A new app does not get to invent a private version of you, or a private version of the ledger.",
        screen: {
          kind: "rows",
          title: "Borrowed, not copied",
          rows: [
            { name: "Pay", meta: "Identity, settlement", value: "Kernel" },
            { name: "Bank", meta: "Identity, permission", value: "Kernel" },
            { name: "AI", meta: "Your ceiling", value: "Kernel" },
          ],
        },
      },
      {
        question: "How does a payment actually move?",
        text: "You name it. The kernel checks you and the rule. An allowed path is used. Both sides get the same line.",
        screen: {
          kind: "pay",
          state: "Settled",
          amount: "1,240",
          party: "North Market",
          detail: "Checked, routed, written once.",
        },
      },
      {
        question: "What does FinOS refuse to be?",
        text: "A bank. An insurer. An exchange. Those institutions keep their role. FinOS is the system they can share.",
        screen: {
          kind: "note",
          kicker: "Not a bank",
          body: "Deposits stay at the bank. Cover stays with the insurer. A market stays a market.",
          record: "The kernel is the shared layer. Not a charter.",
        },
      },
    ],
    steps: [
      { title: "You", text: "Confirmed, once." },
      { title: "Permission", text: "Read, before anything moves." },
      { title: "A path", text: "Chosen only from what is allowed." },
      { title: "A line", text: "Written once, seen by both sides." },
    ],
    kernel: "This is the kernel. The other apps are how a person, a shop, and a company use it.",
    faqs: [
      { q: "Do I open FinOS, or an app?", a: "You open an app, the way you open Pay. FinOS is what those apps stand on." },
      { q: "Can an outside app use it?", a: "Yes, through Connect. They call the kernel. They do not copy it." },
      { q: "Is every app available today?", a: "The system is described here in full. Quantum is reserved and is not a product you can use." },
    ],
  },
  {
    id: "connect",
    name: "Connect",
    group: "system",
    glyph: "link",
    kicker: "For builders",
    headline: "Call the kernel. Do not copy it.",
    line: "Banks, apps, and agents use identity, permission, and settlement. Their product stays theirs. The shared parts stay here.",
    forWhom: "A bank, an app, or an agent that should plug in.",
    outcomes: ["Call identity and settlement", "Hear an event once", "Keep your own product"],
    hero: {
      kind: "rows",
      title: "A delivery app",
      rows: [
        { name: "identity.check", meta: "Called", value: "You" },
        { name: "payment.settle", meta: "Called", value: "220" },
        { name: "event", meta: "payment.settled", value: "Once" },
      ],
      foot: "Their app. The kernel's record.",
    },
    features: [
      {
        question: "What do I not rebuild?",
        text: "Who the person is, whether this payment is allowed, and the line that says it settled. Those three are the reason to connect.",
        screen: {
          kind: "services",
          title: "You call",
          rows: [
            { name: "Identity", detail: "Is this the same person?" },
            { name: "Permission", detail: "May this payment run?" },
            { name: "Settlement", detail: "Did it arrive?" },
          ],
        },
      },
      {
        question: "What stays mine?",
        text: "Your screens, your customers, your brand. Connect is not a white-label bank in your colors.",
        screen: {
          kind: "note",
          kicker: "Yours",
          body: "The delivery app still looks like the delivery app. It collects through Pay instead of building a wallet.",
          record: "A call. Not a copy of the ledger.",
        },
      },
      {
        question: "How do I hear what happened?",
        text: "An event, once. payment.settled means both sides already have the record. You do not poll three rails.",
        screen: {
          kind: "note",
          kicker: "payment.settled",
          body: "220 to the rider. One event. The app does not reconcile three wallets at midnight.",
          record: "Heard once.",
        },
      },
    ],
    steps: [
      { title: "A partner", text: "A bank, an app, or an agent." },
      { title: "A key", text: "Scoped to what they may call." },
      { title: "A call", text: "Identity, permission, or settlement." },
      { title: "An event", text: "What happened, once." },
    ],
    kernel: "Partners call the kernel. They do not reimplement it.",
    faqs: [
      { q: "Do you host my whole app?", a: "No. You keep the product. You call the shared parts." },
      { q: "Can I store my own copy of the ledger?", a: "You can keep your own notes. The settlement record stays here, so there is one line." },
      { q: "Is there a sandbox?", a: "Calls are scoped. A test key cannot move live money." },
    ],
  },
  {
    id: "quantum",
    name: "Quantum",
    group: "later",
    glyph: "orbit",
    kicker: "Reserved",
    headline: "A seat. Nothing you can use today.",
    line: "A layer kept open for a capability finance does not have yet. Nothing is for sale, and nothing is claimed.",
    forWhom: "Nobody, yet. The slot exists so the system does not have to be redesigned later.",
    outcomes: ["See that the layer is empty", "No promise of speed or safety", "If it arrives, it uses this kernel"],
    hero: {
      kind: "note",
      kicker: "Reserved",
      body: "There is a place in the system for a later capability. It is empty on purpose.",
      record: "Not a product. Not a waitlist.",
    },
    features: [
      {
        question: "What is being claimed?",
        text: "Nothing. Not a faster payment, not a safer ledger, not a date.",
        screen: {
          kind: "note",
          kicker: "Not claimed",
          body: "No benchmark. No launch date. No token.",
          record: "An empty seat is not a feature.",
        },
      },
      {
        question: "Why mention it?",
        text: "So the map of the system is honest. Hiding the slot would imply the desktop is finished forever.",
        screen: {
          kind: "services",
          title: "If a real capability arrives",
          rows: [
            { name: "Identity", detail: "The same person." },
            { name: "Permission", detail: "The same rules." },
            { name: "Record", detail: "The same line." },
          ],
        },
      },
      {
        question: "Can I turn it on?",
        text: "No. There is no switch. When there is a real capability, it will be a product with a page that says what it does.",
        screen: {
          kind: "toggles",
          title: "Quantum",
          rows: [
            { name: "Available", detail: "No", on: false },
            { name: "Uses the kernel", detail: "Only if it ever ships", on: false },
          ],
        },
      },
    ],
    steps: [
      { title: "A slot", text: "Named, so it is not a rumor." },
      { title: "No claim", text: "Nothing to buy or enable." },
      { title: "Same kernel", text: "A future capability would still ask permission." },
      { title: "A real page", text: "Only when there is something true to put on it." },
    ],
    kernel: "The slot is real. The capability is not. It does not get a private identity if it ever arrives.",
    faqs: [
      { q: "Is this quantum computing?", a: "It is a reserved layer. It is not a claim that quantum hardware is in the product." },
      { q: "Can I join a waitlist?", a: "There is nothing to join. The page is here so the absence is explicit." },
      { q: "Why is the icon on the desktop?", a: "So you can see the whole system, including the part that is not ready." },
    ],
  },
];

export function getProduct(id: string) {
  return PRODUCTS.find((product) => product.id === id);
}

export function productsIn(group: GroupId) {
  return PRODUCTS.filter((product) => product.group === group);
}
