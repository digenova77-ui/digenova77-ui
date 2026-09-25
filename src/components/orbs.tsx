export function Orbs({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-[6.2rem] w-[9.2rem] ${className}`} aria-hidden="true">
      <i className="orb orb-d" />
      <i className="orb orb-b" />
      <i className="orb orb-c" />
      <i className="orb orb-a" />
      <style>{`
        .orb {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle at 32% 28%, #c8e4ff 0%, #4a8fd4 38%, #16324f 72%, #070b12 100%);
          box-shadow: inset -12px -16px 28px rgb(0 0 0 / 0.55), 0 18px 32px rgb(0 20 40 / 0.55);
        }
        .orb-a { width: 4.6rem; height: 4.6rem; left: 2.3rem; top: 0.2rem; z-index: 3; animation: rte-float 4.2s ease-in-out infinite; }
        .orb-b { width: 3.4rem; height: 3.4rem; left: 0.2rem; top: 1.5rem; z-index: 2; animation: rte-float 5s ease-in-out infinite 0.3s; }
        .orb-c { width: 3.1rem; height: 3.1rem; left: 5.6rem; top: 1.7rem; z-index: 2; animation: rte-float 4.6s ease-in-out infinite 0.5s; }
        .orb-d { width: 2.2rem; height: 2.2rem; left: 1.6rem; top: 3.3rem; z-index: 1; opacity: 0.9; animation: rte-float 5.4s ease-in-out infinite 0.2s; }
        @keyframes rte-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .orb-a, .orb-b, .orb-c, .orb-d { animation: none; }
        }
      `}</style>
    </div>
  );
}
