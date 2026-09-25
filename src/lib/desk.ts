export const NETWORKS = [
  { id: "ca", label: "Canada", pole: "Infoway / CIHI books" },
  { id: "on", label: "Ontario", pole: "OHTs · Epic / Meditech / Cerner" },
  { id: "ab", label: "Alberta", pole: "AHS · Connect Care" },
  { id: "bc", label: "British Columbia", pole: "Fraser · VCH · Island · Interior · Northern" },
  { id: "qc", label: "Quebec", pole: "CISSS / CIUSSS · DSQ" },
  { id: "nb", label: "New Brunswick", pole: "Horizon / Vitalité" },
  { id: "ns", label: "Nova Scotia", pole: "NS Health · OPOR" },
  { id: "pe", label: "PEI", pole: "Health PEI" },
  { id: "nl", label: "Newfoundland & Labrador", pole: "NL Health Services" },
  { id: "sk", label: "Saskatchewan", pole: "SHA · eHealth" },
  { id: "mb", label: "Manitoba", pole: "Shared Health · eChart" },
  { id: "yt", label: "Yukon", pole: "Yukon Health" },
  { id: "nt", label: "NWT", pole: "NTHSSA" },
  { id: "nu", label: "Nunavut", pole: "Dept. of Health" },
] as const;

export const VERBS = ["implement", "upgrade", "integrate"] as const;

export type Verb = (typeof VERBS)[number];
export type NetworkId = (typeof NETWORKS)[number]["id"];

export const FTE_HOURS = 1850;
export const NIGHT_HOURS = 8;
export const WEEKS_IN_YEAR = 48;

export function sketchHours(mins: number, timesPerWeek: number) {
  const weekHrs = (mins * timesPerWeek) / 60;
  const yearHrs = weekHrs * WEEKS_IN_YEAR;
  return { weekHrs, yearHrs };
}

export function formatCad(n: number) {
  return n.toLocaleString("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  });
}

export function formatNum(n: number) {
  return Math.round(n).toLocaleString("en-CA");
}

export function formatTenths(n: number) {
  return (Math.round(n * 10) / 10).toLocaleString("en-CA");
}

export async function sha256Hex(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function networkById(id: string) {
  return NETWORKS.find((n) => n.id === id) ?? NETWORKS[1];
}
