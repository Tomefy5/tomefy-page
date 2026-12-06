"use client";

import { Instrument_Serif } from "next/font/google";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MotionWrapper, MagneticButton, Marquee } from "@/components/ui";
import HeroBackground from "@/components/ui/HeroBackground";

type HeroSectionProps = {
  eyebrow: string;
  headline: string;
  subtitle: string;
  cta: string;
  secondaryAction: string;
  locale: string;
};

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

function WordReveal({
  text,
  delay = 0,
  interval = 0.09,
  serif = false,
}: {
  text: string;
  delay?: number;
  interval?: number;
  serif?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className="inline-flex flex-wrap gap-x-[0.3em]">
      {words.map((word, i) => (
        <span
          key={i}
          className={`${serif ? "heading-display-serif" : ""} break-words animate-[hero-word-reveal_0.8s_cubic-bezier(0.16,1,0.3,1)_${(delay + i * interval).toFixed(2)}s_both]`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

export default function HeroSection({
  eyebrow,
  headline,
  subtitle,
  cta,
  secondaryAction,
  locale,
}: HeroSectionProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const workHref = `/${locale}/work`;
  const contactHref = `/${locale}/contact`;
  const isWork = pathname === workHref;

  return (
    <section
      className={`relative flex min-h-screen items-center justify-center overflow-hidden ${instrumentSerif.variable} ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <HeroBackground />

      {/* Decorative corner glows */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] opacity-20 md:h-[600px] md:w-[600px]"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at center, rgba(201, 169, 255, 0.12), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 h-[400px] w-[400px] opacity-10 md:h-[500px] md:w-[500px]"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at center, rgba(180, 140, 255, 0.08), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center md:px-10 lg:px-12">
        {/* Editorial marquee — immersion */}
        <MotionWrapper variant="fadeIn" delay={0.05}>
          <Marquee
            items={[
              "AI Automation · Agent Engineering · Entrepreneurship",
              "Automatisation IA · Ingénierie d'Agents · Entrepreneuriat",
              "Systems that think · Decide · Act",
            ]}
            speed={35}
            className="mb-8"
          />
        </MotionWrapper>

        {/* Eyebrow label */}
        <MotionWrapper variant="fadeInUp" delay={0.15}>
          <p className="label-eyebrow mb-6 animate-[hero-word-reveal-secondary_0.6s_ease-out_0.15s_both] text-accent-secondary">
            {eyebrow}
          </p>
        </MotionWrapper>

        {/* Hero heading with split-word reveal */}
        <h1 className="heading-hero mb-4">
          <span className="inline-block bg-gradient-to-r from-accent via-text-primary to-accent bg-clip-text bg-[length:200%_auto] text-transparent animate-[gradient-shift_6s_ease-in-out_infinite] will-change-[background-position]">
            <WordReveal text={headline} delay={0.3} interval={0.09} serif />
          </span>
        </h1>

        {/* Subtitle */}
        <MotionWrapper variant="fadeInUp" delay={0.85}>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-body-lg text-text-secondary animate-[hero-word-reveal-secondary_0.8s_ease-out_0.85s_both] md:text-xl">
            {subtitle}
          </p>
        </MotionWrapper>

        {/* CTAs */}
        <MotionWrapper variant="fadeInUp" delay={1.1}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <MagneticButton
              href={contactHref}
              intensity={0.35}
              className="!px-8 !py-3.5 !text-sm"
            >
              {cta}
              <span aria-hidden="true">&rarr;</span>
            </MagneticButton>
            <MagneticButton
              href={workHref}
              variant="ghost"
              intensity={0.25}
              className={`!px-8 !py-3.5 !text-sm ${isWork ? "opacity-50 pointer-events-none" : ""}`}
            >
              {secondaryAction}
            </MagneticButton>
          </div>
        </MotionWrapper>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-[hero-fade_0.5s_ease-out_1.8s_both]">
        <div className="flex flex-col items-center gap-2">
          <span className="h-10 w-px bg-gradient-to-b from-accent/40 to-transparent animate-[scroll-hint_2.5s_ease-in-out_infinite]" />
          <span className="text-[0.625rem] font-medium tracking-[0.15em] text-text-tertiary/50 uppercase animate-[breathe_3s_ease-in-out_infinite]">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
