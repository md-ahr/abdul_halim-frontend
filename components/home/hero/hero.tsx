import Image from "next/image";

import { Badge } from "@/components/shared/ui/badge";
import { Button } from "@/components/shared/ui/button";

import { HeroVideoPlayButton } from "./hero-video-play-button";

const heroVideoUrl =
  process.env.NEXT_PUBLIC_HERO_VIDEO_URL ??
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-950">
      <div className="relative z-2 flex w-full flex-col items-center justify-end gap-6 px-7 pt-30 text-center md:pt-35">
        <Badge className="heading-6 h-9 w-auto rounded-xl bg-[#171B21] px-4 py-2 font-normal text-neutral-300 shadow-[0_8px_40px_rgba(36,102,242,0.15)]">
          30% off until 4J: 2h : 41m : 17s
        </Badge>

        <div className="flex w-full flex-col items-center gap-8">
          <div className="flex w-full flex-col items-center gap-5">
            <h1 className="heading-1 max-w-[560px] font-medium tracking-[-0.02em] text-neutral-200">
              Master Focus &amp; Get More Done in Less Time
            </h1>

            <p className="text-body max-w-[460px] text-neutral-400">
              A step-by-step system to eliminate procrastination, train your brain for deep work,
              and boost productivity effortlessly.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="primary" size="md">
              Enroll now
            </Button>
            <Button variant="secondary" size="md">
              Curriculm
            </Button>
          </div>
        </div>
      </div>

      <div className="relative z-0 flex w-full flex-col items-center justify-center gap-2 px-4 py-[60px] sm:px-10">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-screen w-360 -translate-x-1/2"
          style={{ background: "#1245B3", filter: "blur(200px)" }}
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, rgba(36,102,242,0.34) 0px, rgba(36,102,242,0.34) 1px, rgba(36,102,242,0) 4px, rgba(36,102,242,0) 8px)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 38%, black 100%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 38%, black 100%)",
          }}
        />

        <div className="relative h-[280px] sm:h-[420px] lg:h-[599px] w-full max-w-[1064px] overflow-hidden rounded-3xl">
          <div className="absolute inset-0 z-1 bg-black/20" />
          <div className="absolute inset-0 z-2 bg-black/20" />

          <div className="relative size-full">
            <Image
              src="/images/hero-video.webp"
              alt="Person in front of desktop setup"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1200px) 90vw, 1064px"
            />
            <HeroVideoPlayButton
              videoSrc={heroVideoUrl}
              className="absolute left-1/2 top-[calc(50%+0.5px)] z-3 -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
