
import { motion } from "motion/react";
import { conference } from "../../data/conference";

export function Header() {
  return (
    <header className="w-full border-b border-[var(--color-border)] bg-white px-3 py-1 md:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

        {/* Left: SIES Logo + Conference Identity */}
        <div className="flex min-w-0 items-center gap-2.5">
          <a
            href={conference.organiser.website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SIES College of Management Studies"
            className="shrink-0"
          >
            <img
              src="/Siescoms-logo.png?v=2"
              alt="SIES College of Management Studies logo"
              style={{
                width: "200px",
                height: "auto",
                maxWidth: "200px",
                display: "block",
              }}
            />
          </a>

          <div
            className="h-7 w-px shrink-0 bg-gold"
            aria-hidden="true"
          />

          <div className="min-w-0">
            <h1 className="font-serif text-sm font-bold leading-tight text-navy sm:text-base">
              {conference.acronym}
            </h1>

            <p className="mt-0.5 truncate text-[9px] leading-snug text-black sm:text-[10px]">
              {conference.fullName}
            </p>
          </div>
        </div>

        {/* Right: Animated Conference Date */}
        <div className="hidden shrink-0 items-center sm:flex">
          <motion.span
            animate={{
              y: [0, -3, 0],
              boxShadow: [
                "0 0 8px rgba(229, 168, 43, 0.25), 0 0 12px rgba(31, 53, 137, 0.08)",
                "0 0 16px rgba(229, 168, 43, 0.55), 0 0 25px rgba(31, 53, 137, 0.18)",
                "0 0 8px rgba(229, 168, 43, 0.25), 0 0 12px rgba(31, 53, 137, 0.08)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="rounded-full border border-[#E5A82B]/60 bg-cream px-4 py-1.5 text-[11px] font-serif font-bold tracking-wide text-navy sm:text-xs"
          >
            23rd & 24th April 2027
          </motion.span>
        </div>

      </div>
    </header>
  );
}

export default Header;
