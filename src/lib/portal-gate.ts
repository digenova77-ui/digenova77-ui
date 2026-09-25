/** Published card links. Crypto gates sit on paid doors only, and they are shut. */
export const CRYPTO_RAILS = ["BTC", "ETH", "SOL"] as const;

const SHUT_GATE = {
  open: false as const,
  rails: CRYPTO_RAILS,
  address: null,
};

export const PORTAL = {
  currency: "CAD",
  ledgerEarned: 0,
  v1: {
    tier: "v1",
    name: "Free look",
    cad: 0,
    path: "/api/v1/look",
    pay: null as string | null,
    crypto: null,
    meaning: "The desk. Rooms that exist. No key. No crypto gate.",
  },
  paid: {
    tier: "v2",
    name: "Paid look",
    cad: 49,
    path: "/api/v2/look",
    pay: "https://buy.stripe.com/8x2eVfbufe2d7ip9ohffy04",
    crypto: { ...SHUT_GATE, equalCad: 49 },
    meaning: "Leaf. Twelve months. Card link is published. Crypto gate is shut.",
  },
  finance: {
    tier: "v2",
    name: "Financial RTE",
    cad: 480,
    term: "twelve months",
    path: "/api/v2/finance",
    pay: null as string | null,
    crypto: { ...SHUT_GATE, equalCad: 480 },
    meaning: "The market seat. Daily reference is on the desk. Not a live book. Card link is not published. Crypto gate is shut.",
  },
  private: {
    tier: "v2",
    name: "Private",
    cad: 120,
    path: "/api/v2/private",
    pay: "https://buy.stripe.com/14A6oJ2XJ0bngSZ581ffy01",
    crypto: { ...SHUT_GATE, equalCad: 120 },
    meaning: "Secure API access. Card link is published. Crypto gate is shut. No key is cut.",
  },
} as const;

export const FREE_ROOMS = ["Unity", "SIMA", "Hockey", "Ice", "Easthill", "Encyclopedia"] as const;

/** Posted prices. Card links exist only on paid look and private. */
export const FINANCE_MATRIX = [
  {
    id: "reference",
    name: "Reference",
    seats: "open desk",
    cad: 0,
    term: null,
    delivers: "Five pairs. Daily reference.",
  },
  {
    id: "seat",
    name: "Seat",
    seats: "1",
    cad: 480,
    term: "twelve months",
    delivers: "One named seat. Same reference.",
  },
  {
    id: "desk",
    name: "Desk",
    seats: "5",
    cad: 1800,
    term: "twelve months",
    delivers: "Five seats. CAD $360 each.",
  },
  {
    id: "floor",
    name: "Floor",
    seats: "20",
    cad: 4800,
    term: "twelve months",
    delivers: "Twenty seats. CAD $240 each.",
  },
] as const;
