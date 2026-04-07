import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "@/components/shared/svg/arrow-right";
import { FOOTER_LEGAL_LINKS } from "@/lib";

const credibilityAvatars = [
  { src: "/images/mizunokozuki.webp", alt: "Student" },
  { src: "/images/tima-miroshnichenko.webp", alt: "Student" },
  { src: "/images/annushka-ahuja.webp", alt: "Student" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-2 flex w-full flex-col items-center bg-neutral-800">
      <div className="container-wrapper w-full flex flex-col gap-10 py-12 sm:gap-12 sm:py-16 md:flex-row items-center md:justify-between md:gap-8 md:py-20">
        <div className="flex max-w-[355px] flex-col gap-5 text-center md:text-left">
          <h2 className="heading-2 max-w-[250px] font-medium tracking-[-0.02em] text-neutral-200">
            The Deep Work Blueprint
          </h2>
          <p className="text-body text-neutral-400">Master Focus & Get More Done in Less Time</p>
        </div>

        <div className="flex w-full max-w-[320px] flex-col gap-[9px] rounded-3xl bg-primary-500 p-5 min-h-[180px] justify-between md:shrink-0">
          <div className="flex w-full min-w-0 items-center justify-between gap-4">
            <div className="flex shrink-0 items-center">
              {credibilityAvatars.map((avatar, index) => (
                <div
                  key={avatar.src}
                  className="relative size-10 shrink-0 overflow-hidden rounded-full border-2 border-primary-500 bg-neutral-600"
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

            <Link
              href="#pricing"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white p-2 backdrop-blur-[10px] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Join now"
            >
              <ArrowRight
                width={24}
                height={24}
                stroke="currentColor"
                strokeWidth={2}
                className="text-primary-500"
                aria-hidden
              />
            </Link>
          </div>

          <p className="text-body text-white">Join with 5K other students</p>
        </div>
      </div>

      <div className="relative flex container-wrapper w-full flex-col-reverse gap-10 py-8 md:flex-row md:items-center md:justify-between md:gap-8 md:pb-[60px]">
        <div className="absolute z-10 top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary-500 to-transparent" />

        <p className="text-center text-[15px] leading-[135%] text-neutral-300 md:text-left">
          © Copyright {year}, All Rights Reserved
        </p>

        <nav aria-label="Footer legal" className="flex justify-center md:justify-end">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 md:gap-y-3">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[15px] leading-[135%] text-neutral-300 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
