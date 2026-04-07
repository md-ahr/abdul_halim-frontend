"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";

import { Badge } from "@/components/shared/ui/badge";
import { CaretDown } from "@/components/shared/svg/caret-down";
import { CaretUp } from "@/components/shared/svg/caret-up";
import { CheckFilled } from "@/components/shared/svg/check-filled";
import { Play } from "@/components/shared/svg/play";
import { cn } from "@/lib";

type Lesson = Readonly<{
  title: string;
  time: string;
  isPreview?: boolean;
}>;

type Module = Readonly<{
  id: string;
  title: string;
  durationLabel: string;
  lessons: readonly Lesson[];
}>;

const modules: readonly Module[] = [
  {
    id: "m1",
    title: "Module 1: Foundations of Deep Work",
    durationLabel: "1.7h of video",
    lessons: [
      { title: "Understanding Focus & Distraction", time: "14:23", isPreview: true },
      { title: "The Science Behind Deep Work", time: "22:51" },
      { title: "Identifying Your Productivity Killers", time: "34:42" },
      { title: "How to Strengthen Your Attention Span", time: "27:08" },
    ],
  },
  {
    id: "m2",
    title: "Module 2: Building Your Deep Work Routine",
    durationLabel: "1.3h of video",
    lessons: [
      { title: "Designing Your Ideal Deep Work Block", time: "18:12" },
      { title: "Environment, Triggers, and Pre-Work Rituals", time: "24:05" },
      { title: "Time Blocking and Calendar Defense", time: "21:33" },
      { title: "Reviewing and Tuning Your Weekly Rhythm", time: "19:40" },
    ],
  },
  {
    id: "m3",
    title: "Module 3: Eliminating Procrastination",
    durationLabel: "1.5h of video",
    lessons: [
      { title: "Why We Procrastinate: Triggers and Patterns", time: "26:18" },
      { title: "Lowering Friction and the Two-Minute Rule", time: "23:44" },
      { title: "Chunking Big Projects into Momentum Wins", time: "28:09" },
      { title: "Accountability Systems That Actually Stick", time: "25:11" },
    ],
  },
  {
    id: "m4",
    title: "Module 4: Advanced Focus & Productivity Hacks",
    durationLabel: "1.2h of video",
    lessons: [
      { title: "Batching, Context Switching, and Attention Residue", time: "20:02" },
      { title: "Tools and Workflows for Sustained Focus", time: "17:55" },
      { title: "Deep Work in Teams and Async Collaboration", time: "22:18" },
      { title: "Long-Term Maintenance Without Burnout", time: "19:45" },
    ],
  },
];

const featureItems = [
  "6h of videos – Step-by-step deep work strategies.",
  "Templates & Trackers – Stay on track effortlessly.",
  "Live Q&As – Expert guidance & accountability.",
  "Exclusive Community – Connect with others.",
] as const;

function GradientRule({ position }: Readonly<{ position: "top" | "bottom" }>) {
  const positionClasses = position === "top" ? "top-0" : "bottom-0";
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-0 right-0 h-px bg-linear-to-r from-transparent via-primary-500 to-transparent",
        positionClasses,
      )}
    />
  );
}

type CurriculumBadgeProps = Readonly<{ children: ReactNode; className?: string }>;

function CurriculumBadge({ children, className }: CurriculumBadgeProps) {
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

type LessonRowProps = Readonly<{
  lesson: Lesson;
  isActivePlay: boolean;
  showTopDivider: boolean;
}>;

function LessonRow({ lesson, isActivePlay, showTopDivider }: LessonRowProps) {
  return (
    <div className="relative">
      {showTopDivider ? <GradientRule position="top" /> : null}
      <div className="flex gap-4 py-8 items-center">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <span
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-white/30 p-1.5",
              isActivePlay ? "bg-white text-primary-500" : "bg-white/20 text-neutral-700",
            )}
          >
            <Play width={20} height={20} className="shrink-0" fill="currentColor" aria-hidden />
          </span>
          <p className="min-w-0 flex-1 text-[17px] font-normal leading-[135%] text-neutral-400">
            {lesson.title}
          </p>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-6 pl-12 sm:pl-0 sm:gap-6">
          {lesson.isPreview ? (
            <span className="inline-flex h-7 shrink-0 items-center justify-center rounded-full bg-[#171B21] px-4 text-[15px] font-normal leading-[135%] text-primary-400">
              Preview
            </span>
          ) : null}
          <span className="text-right text-[17px] font-normal leading-[135%] tabular-nums text-neutral-400">
            {lesson.time}
          </span>
        </div>
      </div>
    </div>
  );
}

export function Curriculum() {
  const headingId = useId();
  const [openId, setOpenId] = useState<string>("m1");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? prev : id));
  };

  return (
    <section className="bg-neutral-950 text-neutral-200 py-50 lg:py-60" aria-labelledby={headingId}>
      <div className="container-wrapper flex flex-col items-center">
        <div className="flex w-full max-w-[640px] flex-col items-center gap-8 text-center">
          <CurriculumBadge>Course Curriculum</CurriculumBadge>

          <h2
            id={headingId}
            className="heading-2 font-medium tracking-[-0.02em] text-neutral-200 lg:max-w-[640px]"
          >
            Mastering Deep Work: A Structured Path to Peak Productivity
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-15 mt-30 lg:mt-40">
          <div className="mx-auto w-full max-w-[560px] lg:mx-0 lg:flex-1">
            <div className="overflow-hidden rounded-2xl bg-neutral-950">
              {modules.map((module) => {
                const isOpen = openId === module.id;
                const panelId = `${module.id}-panel`;
                const headerId = `${module.id}-header`;

                return (
                  <div key={module.id} className="relative">
                    <h3 className="m-0">
                      <button
                        type="button"
                        id={headerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(module.id)}
                        className="flex w-full items-center gap-6 px-6 py-8 text-left sm:gap-10 sm:px-6"
                      >
                        <span className="flex min-w-0 flex-1 flex-col gap-2">
                          <span className="text-[20px] font-medium leading-[135%] text-neutral-300">
                            {module.title}
                          </span>
                          <span className="text-[15px] font-normal leading-[135%] text-neutral-400">
                            {module.durationLabel}
                          </span>
                        </span>
                        <span className="flex size-8 shrink-0 items-center justify-center text-white">
                          {isOpen ? (
                            <CaretUp width={32} height={32} fill="currentColor" aria-hidden />
                          ) : (
                            <CaretDown width={32} height={32} fill="currentColor" aria-hidden />
                          )}
                        </span>
                      </button>
                    </h3>

                    {isOpen && module.lessons.length > 0 ? (
                      <section
                        id={panelId}
                        aria-labelledby={headerId}
                        className="relative px-3 min-[400px]:px-6 pb-6 pt-0"
                      >
                        <GradientRule position="top" />
                        <div className="flex flex-col">
                          {module.lessons.map((lesson, index) => (
                            <LessonRow
                              key={`${module.id}-${index}`}
                              lesson={lesson}
                              isActivePlay={module.id === "m1" && index === 0}
                              showTopDivider={index > 0}
                            />
                          ))}
                        </div>
                      </section>
                    ) : null}

                    <GradientRule position="bottom" />
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="mx-auto w-full max-w-[440px] lg:sticky lg:top-24 lg:flex-1 lg:self-start">
            <div className="flex flex-col gap-10 rounded-3xl bg-neutral-800 px-8 pb-8 pt-10 sm:gap-16 sm:px-8">
              <h3 className="heading-3 font-medium text-neutral-300">Not only video lessons!</h3>

              <ul className="flex flex-col gap-6">
                {featureItems.map((text) => (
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

              <Link
                href="#pricing"
                className="inline-flex h-[47px] w-full items-center justify-center rounded-xl bg-primary-500 px-5 text-[17px] font-medium text-white shadow-sm transition-colors duration-200 ease-out hover:bg-primary-600 active:bg-primary-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
              >
                Enroll now
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
