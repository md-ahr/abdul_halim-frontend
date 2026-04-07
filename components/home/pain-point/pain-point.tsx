import Image from "next/image";
import type { ReactNode } from "react";

import { Badge } from "@/components/shared/ui/badge";
import { cn } from "@/lib";

const topRowImages = [
  { src: "/images/tima-miroshnichenko.webp", alt: "Person looking stressed at a laptop" },
  { src: "/images/a-darmel.webp", alt: "Person overwhelmed at a desk" },
  { src: "/images/anthonyshkraba-production.webp", alt: "Person working late at a computer" },
] as const;

const sideStackImages = [
  { src: "/images/mizunokozuki.webp", alt: "Person focused while studying" },
  { src: "/images/annushka-ahuja.webp", alt: "Person working calmly at a laptop" },
  { src: "/images/jozsef-hocza.webp", alt: "Person in deep work at a desk" },
] as const;

const credibilityAvatars = [
  { src: "/images/mizunokozuki.webp", alt: "Student" },
  { src: "/images/tima-miroshnichenko.webp", alt: "Student" },
  { src: "/images/annushka-ahuja.webp", alt: "Student" },
] as const;

type PainPointBadgeProps = Readonly<{ children: ReactNode; className?: string }>;

function PainPointBadge({ children, className }: PainPointBadgeProps) {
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

export function PainPoint() {
  return (
    <section className="bg-neutral-950 text-neutral-200">
      <div className="container-wrapper flex flex-col">
        <div className="flex flex-col items-center py-40 lg:py-50 gap-8">
          <PainPointBadge>Are Distractions Holding You Back?</PainPointBadge>

          <h2 className="heading-1 max-w-[928px] text-center font-normal tracking-[-0.02em] text-balance">
            <span className="text-neutral-200">
              If you struggle to focus, feel overwhelmed by endl
            </span>
            <span className="text-neutral-500">
              ess tasks, or procrastinate instead of making progress, you’re not alone.
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2">
            {topRowImages.map(({ src, alt }) => (
              <div
                key={src}
                className="relative shrink-0 overflow-hidden rounded-xl h-[92px] w-[92px] min-[400px]:h-[110px] min-[400px]:w-[110px] sm:h-[120px] sm:w-[118px]"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 399px) 92px, (max-width: 639px) 110px, 118px"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pb-40 lg:pb-50 min-[520px]:flex-row lg:items-stretch lg:gap-4">
          <div className="hidden md:block relative mx-auto aspect-526/642 w-full max-w-[350px] lg:max-w-[526px] shrink-0 overflow-hidden rounded-3xl lg:mx-0 lg:min-h-[400px] lg:flex-1 lg:self-stretch lg:max-h-[642px]">
            <Image
              src="/images/tima-miroshnichenko-2.webp"
              alt="Person focusing deeply on a laptop"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 526px"
            />
          </div>

          <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-between gap-20 md:gap-10 rounded-3xl bg-neutral-800 p-8 sm:p-10 lg:min-h-[400px] lg:max-h-[642px] lg:min-w-[min(100%,520px)]">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start sm:gap-4">
              <PainPointBadge className="self-start">No worries</PainPointBadge>

              <div className="flex flex-col items-start gap-2 sm:items-end">
                <div className="flex shrink-0 items-center">
                  {credibilityAvatars.map((avatar, index) => (
                    <div
                      key={avatar.src}
                      className="relative size-10 shrink-0 overflow-hidden rounded-full border-2 border-neutral-800 bg-neutral-600"
                      style={{
                        marginRight: index < credibilityAvatars.length - 1 ? -10 : 0,
                        zIndex: 3 + index,
                      }}
                    >
                      <Image
                        src={avatar.src}
                        alt={avatar.alt}
                        width={40}
                        height={40}
                        className="size-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="heading-6 text-left font-normal text-neutral-300 sm:text-right">
                  Join with 5K other students
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-10 min-[520px]:flex-row min-[520px]:items-center justify-between">
              <div className="flex max-w-[500px] flex-col justify-end gap-8">
                <p className="max-w-[200px] text-[17px] leading-[135%] text-neutral-400">
                  The ability to concentrate deeply is the ultimate productivity hack.
                </p>
                <p className="heading-3 max-w-[240px] font-medium text-neutral-300">
                  And fortunately it’s a skill you can train &amp; develop.
                </p>
              </div>

              <div className="flex shrink-0 flex-row min-[520px]:flex-col! gap-2">
                {sideStackImages.map(({ src, alt }) => (
                  <div
                    key={src}
                    className="relative shrink-0 overflow-hidden rounded-xl h-[72px] min-[400px]:h-[100px] sm:h-[120px] w-[72px] min-[400px]:w-[100px] sm:w-[118px]"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 399px) 92px, (max-width: 639px) 100px, 118px"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
