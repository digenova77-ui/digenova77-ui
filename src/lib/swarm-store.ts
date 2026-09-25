import { create } from "zustand";
import { persist } from "zustand/middleware";

export type LocalReceipt = {
  id: string;
  botId: string;
  iso: string;
  minute: number;
  sha: string;
};

export type LocalNote = {
  id: string;
  fromId: string;
  toId: string;
  text: string;
  iso: string;
};

type SwarmState = {
  selected: string;
  receipts: LocalReceipt[];
  notes: LocalNote[];
  select: (id: string) => void;
  addReceipt: (r: LocalReceipt) => void;
  addNote: (n: LocalNote) => void;
};

export const useSwarm = create<SwarmState>()(
  persist(
    (set) => ({
      selected: "ice",
      receipts: [],
      notes: [],
      select: (id) => set({ selected: id }),
      addReceipt: (r) => set((s) => ({ receipts: [r, ...s.receipts].slice(0, 12) })),
      addNote: (n) => set((s) => ({ notes: [n, ...s.notes].slice(0, 12) })),
    }),
    { name: "botswarms-floor" },
  ),
);

export async function shortSha(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 16);
}
