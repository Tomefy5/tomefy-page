import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/metadata";
import {
  Container,
  Section,
  Heading,
  MotionWrapper,
  PageLayout,
} from "@/components/ui";
import { socialLinks, email } from "@/lib/constants";
import { MagneticButton } from "@/components/ui";

type Props = { params: Promise<{ locale: string }> };

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, namespace: "ContactPage", path: "/contact" });
}

export default async function ContactPage() {
  const t = await getTranslations("ContactPage");

  return (
    <PageLayout>
      <Section>
        <Container className="max-w-2xl text-center">
          <MotionWrapper variant="fadeInUp">
            <Heading variant="display" as="h1">
              {t("heading")}
            </Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-8">
            <p className="text-body text-text-secondary">
              {t("body")}
            </p>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.2} className="mt-12">
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
              <MagneticButton
                href={`mailto:${email}`}
                intensity={0.3}
                className="!px-8 !py-3.5 !text-sm"
              >
                {t("cta")}
                <span aria-hidden="true">→</span>
              </MagneticButton>
              <MagneticButton
                href="https://cal.com/tomefy-w0iuga"
                variant="ghost"
                intensity={0.25}
                className="!px-8 !py-3.5 !text-sm border border-border-glass bg-accent-glass text-accent hover:bg-accent-subtle hover:border-accent/30"
              >
                {t("ctaCalendar")}
                <span aria-hidden="true">→</span>
              </MagneticButton>
            </div>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.3} className="mt-8">
            <p className="caption text-text-tertiary">{email}</p>
          </MotionWrapper>
        </Container>
      </Section>

      <Section decorated>
        <Container className="text-center">
          <MotionWrapper variant="fadeInUp">
            <Heading variant="label">{t("social.heading")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-10">
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
              {socialLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link text-text-secondary transition-all duration-200 hover:text-accent hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {label}
                </a>
              ))}
            </div>
          </MotionWrapper>
        </Container>
      </Section>
    </PageLayout>
  );
}
