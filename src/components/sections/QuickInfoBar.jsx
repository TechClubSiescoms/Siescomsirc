
import { Calendar, Monitor, MapPin, LayoutGrid } from "lucide-react";
import { conference } from "../../data/conference";

const stats = [
  {
    id: "date",
    Icon: Calendar,
    label: "DATE",
    value: " 23rd & 24th April 2027",
  },
  {
    id: "mode",
    Icon: Monitor,
    label: "MODE",
    value: "Hybrid",
    valueFrom: "mode",
  },
  {
    id: "venue",
    Icon: MapPin,
    label: "VENUE",
    value: "SIESCOMS, Nerul",
    valueFrom: "venue",
  },
  {
    id: "tracks",
    Icon: LayoutGrid,
    label: "TRACKS",
    value: "6 tracks · 30+ topics",
  },
];

export function QuickInfoBar() {
  return (
    <section className="relative z-20 -mt-8 bg-white px-4 md:-mt-10 md:px-8 lg:px-10 xl:px-12">
      <div className="relative mx-auto w-full max-w-[1440px]">

        {/* Glass Information Card */}
        <div
          role="list"
          aria-label="Conference quick facts"
          className="
            group relative grid grid-cols-2
            overflow-hidden rounded-2xl
            border border-white/80
            bg-white/80
            shadow-[0_20px_60px_rgba(31,53,137,0.12)]
            backdrop-blur-2xl
            transition-all duration-500
            hover:shadow-[0_25px_70px_rgba(31,53,137,0.18)]
            md:grid-cols-4
          "
        >
          {/* Gold Top Accent */}
          <div
            className="
              absolute left-0 top-0 h-[3px] w-full
              bg-gradient-to-r
              from-transparent via-[#E5A82B] to-transparent
            "
          />

          {stats.map(({ id, Icon, label, value, valueFrom }, index) => {
            const displayValue = valueFrom
              ? conference[valueFrom]
              : value;

            return (
              <div
                key={id}
                role="listitem"
                className={`
                  group/item relative flex flex-col
                  items-center justify-center
                  gap-2 px-3 py-5 text-center
                  transition-all duration-300
                  hover:bg-[#FEF7E6]/70
                  sm:gap-2.5 sm:px-4 sm:py-6
                  lg:py-7
                  ${index < 2 ? "border-b md:border-b-0" : ""}
                  ${index % 2 === 0 ? "border-r" : ""}
                  ${index === 1 ? "md:border-r" : ""}
                  ${index === 2 ? "md:border-r" : ""}
                `}
                style={{ borderColor: "rgba(31,53,137,0.08)" }}
              >
                {/* Icon Container */}
                <div
                  className="
                    relative flex h-10 w-10
                    items-center justify-center
                    rounded-xl
                    border border-[#E5A82B]/20
                    bg-gradient-to-br
                    from-[#FEF7E6] to-white
                    shadow-[0_4px_15px_rgba(229,168,43,0.10)]
                    transition-all duration-300
                    group-hover/item:-translate-y-1
                    group-hover/item:border-[#E5A82B]/50
                    group-hover/item:shadow-[0_8px_25px_rgba(229,168,43,0.25)]
                    sm:h-11 sm:w-11
                  "
                >
                  <Icon
                    size={19}
                    strokeWidth={1.8}
                    className="
                      text-[#E5A82B]
                      transition-all duration-300
                      group-hover/item:scale-110
                      group-hover/item:text-[#1F3589]
                    "
                    aria-hidden="true"
                  />
                </div>

                {/* Label */}
                <span
                  className="
                    text-[10px] font-bold
                    uppercase tracking-[0.18em]
                    text-[#A77917]
                  "
                >
                  {label}
                </span>

                {/* Value */}
                <span
                  className="
                    text-sm font-bold leading-snug
                    text-[#1F3589]
                    sm:text-base
                    lg:text-lg
                  "
                >
                  {displayValue}
                </span>

                {/* Hover Accent */}
                <div
                  className="
                    absolute bottom-0 left-1/2
                    h-[2px] w-0
                    -translate-x-1/2
                    bg-[#E5A82B]
                    transition-all duration-300
                    group-hover/item:w-1/2
                  "
                />
              </div>
            );
          })}
        </div>

        {/* Floating Gold Decorative Dots */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-2 -top-3
            h-6 w-6 rounded-full
            bg-[#E5A82B]/20 blur-md
          "
        />
      </div>
    </section>
  );
}

export default QuickInfoBar;
