import { useId, type ReactNode } from "react";

import { Badge } from "@/components/shared/ui/badge";
import { Bulb } from "@/components/shared/svg/bulb";
import { Brain } from "@/components/shared/svg/brain";
import { CheckFilled } from "@/components/shared/svg/check-filled";
import { Route } from "@/components/shared/svg/route";
import { cn } from "@/lib";

const benefits = [
  {
    id: "focus",
    icon: Bulb,
    text: "Develop laser-sharp focus & eliminate distractions.",
  },
  {
    id: "deep-work",
    icon: Brain,
    text: "Master deep work techniques for smarter productivity.",
  },
  {
    id: "procrastination",
    icon: CheckFilled,
    text: "Overcome procrastination & get more done.",
  },
  {
    id: "habits",
    icon: Route,
    text: "Build lasting habits for long-term success.",
  },
] as const;

type BenefitsBadgeProps = Readonly<{ children: ReactNode; className?: string }>;

function BenefitsBadge({ children, className }: BenefitsBadgeProps) {
  return (
    <Badge
      showDot
      className={cn(
        "heading-6 h-9 w-auto max-w-none shrink-0 rounded-xl bg-[#171B21] px-4 py-2 font-normal text-neutral-300 shadow-[0_8px_40px_rgba(36,102,242,0.15)]",
        className,
      )}
    >
      {children}
    </Badge>
  );
}

export function Benefits() {
  const headingId = useId();

  return (
    <section className="bg-neutral-950 text-neutral-200" aria-labelledby={headingId}>
      <div className="container-wrapper flex flex-col items-center">
        <div className="flex w-full flex-col items-center gap-8">
          <BenefitsBadge>The Deep Work Blueprint</BenefitsBadge>

          <h2
            id={headingId}
            className="heading-2 max-w-[600px] text-center font-medium tracking-[-0.02em] text-neutral-200"
          >
            A self-paced, results-driven course designed to help you
          </h2>
        </div>

        <ol className="flex w-full max-w-[380px] flex-col gap-8 px-4 sm:px-0 pt-20 sm:pt-28 lg:pt-40">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.id}
                className="flex min-h-[192px] w-full flex-row items-center gap-[60px]"
              >
                <div
                  className="flex w-5 shrink-0 flex-col items-center justify-center gap-8 self-stretch"
                  aria-hidden
                >
                  <span className="size-5 shrink-0 rounded-full bg-primary-500 shadow-[0_0_44px_-3px_#2466F2]" />

                  <span
                    className="h-[140px] w-0.5 shrink-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(36, 102, 242, 0) 0%, #2466F2 50%, rgba(36, 102, 242, 0) 100%)",
                    }}
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col items-start gap-5 py-5">
                  <div className="flex size-[68px] shrink-0 items-center justify-center rounded-full bg-[#171B21] p-5 shadow-[0_8px_40px_rgba(36,102,242,0.15)]">
                    <Icon width={28} height={28} fill="white" aria-hidden className="shrink-0" />
                  </div>
                  <p className="w-full max-w-[300px] text-[24px] font-normal leading-[135%] text-neutral-300">
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
