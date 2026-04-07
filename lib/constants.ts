import type { TestimonialItem } from "@/components/home/testimonials/type";

export const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Terms of Conditions", href: "#terms" },
  { label: "Refund Policy", href: "#refund" },
  { label: "Pricing", href: "#pricing" },
  { label: "Support", href: "#support" },
] as const;

export const testimonials: readonly TestimonialItem[] = [
  {
    id: "alex",
    variant: "text",
    name: "Alex Carter",
    role: "Freelance Designer",
    quote:
      "As someone who juggles multiple projects, staying focused was always a challenge. This course gave me a clear system I still use every day.",
    avatarSrc: "/images/yankrukov.webp",
    avatarAlt: "Alex Carter",
  },
  {
    id: "daniel",
    variant: "video",
    name: "Daniel Foster",
    role: "Content creator",
    backgroundSrc: "/images/mizunokozuki-2.webp",
    backgroundAlt: "Daniel Foster speaking to camera",
    avatarSrc: "/images/tima-miroshnichenko-3.webp",
    avatarAlt: "Daniel Foster",
  },
  {
    id: "mark",
    variant: "text",
    name: "Mark Davidson",
    role: "Software Developer",
    quote:
      "I never realized how much distractions were holding me back. After applying the deep work techniques, my output doubled without longer hours.",
    avatarSrc: "/images/mizunokozuki.webp",
    avatarAlt: "Mark Davidson",
  },
  {
    id: "tom",
    variant: "video",
    name: "Tom David",
    role: "Entrepreneur",
    backgroundSrc: "/images/jozsef-hocza.webp",
    backgroundAlt: "Tom David in office setting",
    avatarSrc: "/images/mizunokozuki-3.webp",
    avatarAlt: "Tom David",
  },
  {
    id: "priya",
    variant: "text",
    name: "Priya Nair",
    role: "Product Manager",
    quote:
      "The templates and weekly rhythm finally made deep work feel sustainable. My team noticed the difference in how I show up to meetings.",
    avatarSrc: "/images/annushka-ahuja.webp",
    avatarAlt: "Priya Nair",
  },
  {
    id: "sophia",
    variant: "video",
    name: "Sophia Lee",
    role: "Marketing Lead",
    backgroundSrc: "/images/hero-video.webp",
    backgroundAlt: "Sophia Lee at her desk",
    avatarSrc: "/images/a-darmel.webp",
    avatarAlt: "Sophia Lee",
  },
  {
    id: "james",
    variant: "text",
    name: "James Chen",
    role: "Engineering Manager",
    quote:
      "Blocking deep work on my calendar felt impossible until I used the routines from this course. Fewer meetings, clearer priorities, better code reviews.",
    avatarSrc: "/images/tima-miroshnichenko.webp",
    avatarAlt: "James Chen",
  },
  {
    id: "rachel",
    variant: "video",
    name: "Rachel Kim",
    role: "Startup Founder",
    backgroundSrc: "/images/anthonyshkraba-production.webp",
    backgroundAlt: "Rachel Kim in workspace",
    avatarSrc: "/images/tima-miroshnichenko-2.webp",
    avatarAlt: "Rachel Kim",
  },
  {
    id: "nina",
    variant: "text",
    name: "Nina Patel",
    role: "UX Researcher",
    quote:
      "I finally stopped context-switching every ten minutes. The focus drills are simple but they changed how I run interviews and synthesis sessions.",
    avatarSrc: "/images/a-darmel.webp",
    avatarAlt: "Nina Patel",
  },
  {
    id: "omar",
    variant: "text",
    name: "Omar Hassan",
    role: "Data Analyst",
    quote:
      "Deep work blocks made our reporting cycle predictable. I ship dashboards faster and I’m not burned out by Friday anymore.",
    avatarSrc: "/images/mizunokozuki-2.webp",
    avatarAlt: "Omar Hassan",
  },
  {
    id: "lena",
    variant: "video",
    name: "Lena Vogt",
    role: "Consultant",
    backgroundSrc: "/images/tima-miroshnichenko-2.webp",
    backgroundAlt: "Lena Vogt presenting",
    avatarSrc: "/images/yankrukov.webp",
    avatarAlt: "Lena Vogt",
  },
  {
    id: "marcus",
    variant: "text",
    name: "Marcus Webb",
    role: "Indie Author",
    quote:
      "Writing books on deadline meant fighting every distraction. This system gave me a repeatable deep work sprint I use for every chapter.",
    avatarSrc: "/images/jozsef-hocza.webp",
    avatarAlt: "Marcus Webb",
  },
] as const;
