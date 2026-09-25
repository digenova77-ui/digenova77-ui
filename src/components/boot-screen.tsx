import { Orbs } from "./orbs";

export function BootScreen({ onWake }: { onWake: () => void }) {
  return (
    <button
      type="button"
      onClick={onWake}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-bg text-ink"
      aria-label="Tap to enter RTE desk"
    >
      <Orbs />
      <p className="z-10 mt-6 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-mute">
        MY RTE <span className="text-ice">· tap to enter</span>
      </p>
      <p className="mt-2 max-w-[16rem] text-center font-display text-sm text-mute">
        Picture wakes. No fake whistle. No PHI.
      </p>
    </button>
  );
}
