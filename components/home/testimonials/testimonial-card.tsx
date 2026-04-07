import Image from "next/image";
import { Play } from "@/components/shared/svg/play";
import { cn } from "@/lib";
import type { TextCard, VideoCard } from "./type";

export function TestimonialCard({ item }: Readonly<{ item: VideoCard }>) {
  return (
    <article
      className={cn(
        "relative isolate flex h-[min(400px,85vh)] w-[min(308px,calc(100vw-3rem))] shrink-0 snap-start flex-col overflow-hidden rounded-3xl sm:h-[400px] sm:w-[308px]",
      )}
    >
      <Image
        src={item.backgroundSrc}
        alt={item.backgroundAlt}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 90vw, 308px"
      />
      <div className="absolute inset-0 z-0 bg-black/20" aria-hidden />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col p-6 sm:p-8">
        <div className="relative z-20 size-10 shrink-0 overflow-hidden rounded-full ring-2 ring-black/30">
          <Image
            src={item.avatarSrc}
            alt={item.avatarAlt}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>

        <div className="flex flex-1 items-center justify-center py-6">
          <button
            type="button"
            className="flex size-[60px] shrink-0 items-center justify-center rounded-full border-[3px] border-white/30 bg-white/95 p-4 text-primary-500 backdrop-blur-md transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
            aria-label={`Play video testimonial from ${item.name}`}
          >
            <Play
              width={28}
              height={28}
              fill="currentColor"
              aria-hidden
              className="text-primary-500"
            />
          </button>
        </div>

        <footer className="relative z-20 mt-auto flex flex-col gap-1">
          <span className="text-[20px] font-medium leading-[135%] text-neutral-50">
            {item.name}
          </span>
          <span className="text-[15px] font-normal leading-[135%] text-neutral-200">
            {item.role}
          </span>
        </footer>
      </div>
    </article>
  );
}

export function TestimonialTextCard({ item }: Readonly<{ item: TextCard }>) {
  return (
    <article
      className={cn(
        "flex h-[min(400px,85vh)] w-[min(308px,calc(100vw-3rem))] shrink-0 snap-start flex-col rounded-3xl border border-neutral-700/40 bg-neutral-800 p-6 sm:h-[400px] sm:w-[308px] sm:p-8",
      )}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-6">
        <div className="relative size-10 shrink-0 overflow-hidden rounded-full">
          <Image
            src={item.avatarSrc}
            alt={item.avatarAlt}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <blockquote className="min-h-0 flex-1 text-[17px] font-normal leading-[135%] text-neutral-400">
          <p className="m-0">{item.quote}</p>
        </blockquote>
        <footer className="mt-auto flex flex-col gap-1">
          <cite className="not-italic">
            <span className="text-[20px] font-medium leading-[135%] text-neutral-300">
              {item.name}
            </span>
          </cite>
          <span className="text-[15px] font-normal leading-[135%] text-neutral-400">
            {item.role}
          </span>
        </footer>
      </div>
    </article>
  );
}
