import Link from "next/link";
import { type ReactNode, useId } from "react";
import { CheckFilled } from "@/components/shared/svg/check-filled";
import { HexagonPlus } from "@/components/shared/svg/hexagon-plus";
import { Badge } from "@/components/shared/ui/badge";
import { cn } from "@/lib";

const introPerks = [
  "Bonus: 1:1 coaching session to boost focus.",
  "Discount: Save 30% when you enroll now!",
] as const;

const includedFeatures = [
  "6h of videos - Step-by-step deep work strategies.",
  "Templates & Trackers - Stay on track effortlessly.",
  "Live Q&As - Expert guidance & accountability.",
  "Exclusive Community - Connect with others.",
] as const;

type CtaBadgeProps = Readonly<{ children: ReactNode; className?: string }>;

function CtaBadge({ children, className }: CtaBadgeProps) {
  return (
    <Badge
      showDot
      className={cn(
        "heading-6 w-fit h-9 shrink-0 rounded-xl bg-[#171B21] px-4 py-2 font-normal text-neutral-300 shadow-[0_8px_40px_rgba(36,102,242,0.15)]",
        className,
      )}
    >
      {children}
    </Badge>
  );
}

export function CallToAction() {
  const headingId = useId();

  return (
    // biome-ignore lint/correctness/useUniqueElementIds: Stable #pricing anchor for in-page links (nav, footer).
    <section
      id="pricing"
      className="scroll-mt-24 bg-neutral-950 text-neutral-200 py-30"
      aria-labelledby={headingId}
    >
      <div className="container-wrapper flex flex-col gap-4 lg:flex-row lg:items-stretch lg:justify-center lg:gap-4">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-15 rounded-3xl bg-neutral-800 p-10 sm:p-12.5 lg:p-15">
          <div className="flex flex-col gap-5">
            <CtaBadge>Introducing</CtaBadge>

            <h2
              id={headingId}
              className="text-[clamp(1.75rem,1.25rem+1.5vw,2.5rem)] font-medium leading-[115%] tracking-[-0.02em] text-neutral-200"
            >
              The Deep Work Blueprint
            </h2>

            <p className="text-[17px] font-normal leading-[135%] text-neutral-300">
              What extra you will get if you enroll now
            </p>
          </div>

          <ul className="flex flex-col gap-6">
            {introPerks.map((text) => (
              <li key={text} className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#171B21] p-2 shadow-[0_4px_32px_rgba(36,102,242,0.15)]">
                  <HexagonPlus
                    width={16}
                    height={16}
                    fill="white"
                    aria-hidden
                    className="shrink-0"
                  />
                </span>
                <span className="text-[15px] font-normal leading-[135%] text-neutral-400">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex w-full flex-col gap-10 rounded-3xl bg-neutral-800 p-8 sm:gap-16 sm:pb-8 sm:pt-10 lg:max-w-[480px] lg:shrink-0">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-10">
              <div className="flex flex-row flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 flex-1 items-baseline gap-3">
                  <span className="heading-1 shrink-0 font-medium tabular-nums text-neutral-300">
                    $349
                  </span>
                  <span className="relative inline-block text-[28px] font-medium leading-[115%] tabular-nums text-neutral-400">
                    {"$500"}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -left-2 -right-2 top-1/2 h-[2px] bg-[#FF1818]"
                      style={{ transform: "translateY(50%) rotate(17deg)" }}
                    />
                  </span>
                </div>
                <span className="shrink-0 rounded-xl bg-primary-500 px-4 py-2 text-[15px] font-medium leading-[135%] text-white">
                  30% off
                </span>
              </div>

              <p className="text-[17px] font-normal leading-[135%] text-neutral-300">
                30% off until 4d : 2h : 41m : 17s
              </p>
            </div>

            <ul className="flex flex-col gap-6">
              {includedFeatures.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#171B21] p-2 shadow-[0_4px_32px_rgba(36,102,242,0.15)]">
                    <CheckFilled
                      width={16}
                      height={16}
                      fill="white"
                      aria-hidden
                      className="shrink-0"
                    />
                  </span>
                  <span className="text-[15px] font-normal leading-[135%] text-neutral-400">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="#"
            className="inline-flex h-[47px] w-full items-center justify-center rounded-xl bg-primary-500 px-5 text-[17px] font-medium text-white shadow-sm transition-colors duration-200 ease-out hover:bg-primary-600 active:bg-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
          >
            Enroll now
          </Link>
        </div>
      </div>
    </section>
  );
}
