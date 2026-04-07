import {
  Benefits,
  CallToAction,
  Curriculum,
  Hero,
  PainPoint,
  Testimonials,
} from "@/components/home";
import { ScrollReveal } from "@/components/shared";

export default function Home() {
  return (
    <>
      <Hero />

      <ScrollReveal>
        <PainPoint />
      </ScrollReveal>

      <ScrollReveal>
        <Benefits />
      </ScrollReveal>

      <ScrollReveal>
        <Curriculum />
      </ScrollReveal>

      <ScrollReveal>
        <Testimonials />
      </ScrollReveal>

      <ScrollReveal>
        <CallToAction />
      </ScrollReveal>
    </>
  );
}
