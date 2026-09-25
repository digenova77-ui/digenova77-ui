import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { NetworkId, Verb } from "./desk";

export type DeskState = {
  woken: boolean;
  net: NetworkId;
  verb: Verb;
  mins: number;
  week: number;
  rate: number;
  bookOne: string;
  bookTwo: string;
  mute: string;
  iceSeat: string;
  receipt: string;
  parent: string;
  leftoverNote: string;
  wake: () => void;
  setNet: (id: NetworkId) => void;
  setVerb: (v: Verb) => void;
  setMins: (n: number) => void;
  setWeek: (n: number) => void;
  setRate: (n: number) => void;
  setPair: (patch: { bookOne?: string; bookTwo?: string; mute?: string }) => void;
  setIceSeat: (s: string) => void;
  setLeftoverNote: (s: string) => void;
  setReceipt: (parent: string, receipt: string) => void;
};

export const useDesk = create<DeskState>()(
  persist(
    (set) => ({
      woken: false,
      net: "on",
      verb: "integrate",
      mins: 12,
      week: 8,
      rate: 45.6,
      bookOne: "",
      bookTwo: "",
      mute: "",
      iceSeat: "",
      receipt: "",
      parent: "0".repeat(64),
      leftoverNote: "",
      wake: () => set({ woken: true }),
      setNet: (net) => set({ net }),
      setVerb: (verb) => set({ verb }),
      setMins: (mins) => set({ mins }),
      setWeek: (week) => set({ week }),
      setRate: (rate) => set({ rate: Math.round(rate * 10) / 10 }),
      setPair: (patch) => set(patch),
      setIceSeat: (iceSeat) => set({ iceSeat }),
      setLeftoverNote: (leftoverNote) => set({ leftoverNote }),
      setReceipt: (parent, receipt) => set({ parent, receipt }),
    }),
    { name: "dc.rte.desk" },
  ),
);
