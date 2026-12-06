import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { generatePageMetadata } from "@/lib/metadata";
import {
  Container,
  Section,
  Heading,
  MotionWrapper,
  Float,
  Card,
  PageLayout,
  Marquee,
} from "@/components/ui";

type Props = { params: Promise<{ locale: string }> };

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, namespace: "AboutPage", path: "/about" });
}

export default async function AboutPage() {
  const t = await getTranslations("AboutPage");
  const expertise = t.raw("expertise.items") as {
    title: string;
    description: string;
  }[];

  return (
    <PageLayout>
      <Section>
        <Container>
          <MotionWrapper variant="fadeInUp">
            <Heading variant="label">{t("title")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-6">
            <Heading variant="display">{t("hero.heading")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.2} className="mt-8">
            <div className="space-y-4 text-body text-text-secondary">
              {t("hero.body")
                .split("\n\n")
                .map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
            </div>
          </MotionWrapper>
        </Container>
      </Section>

      <Section decorated>
        <Container>
          <MotionWrapper variant="fadeInUp">
            <Heading variant="label">{t("expertise.heading")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-12">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {expertise.map((item, i) => (
                <Float key={item.title} delay={i * 0.08} distance={6} duration={5}>
                  <Card as="div" className="group text-center">
                    <div className="mx-auto h-12 w-12 rounded-full border border-accent/30 bg-accent/5 flex items-center justify-center mb-4 transition-all duration-300 group-hover:border-accent group-hover:bg-accent/20">
                      <span className="text-accent font-medium text-sm">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="heading-card text-text-primary transition-colors group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="caption mt-3 text-text-secondary">
                      {item.description}
                    </p>
                  </Card>
                </Float>
              ))}
            </div>
          </MotionWrapper>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-3xl">
          <MotionWrapper variant="fadeInUp">
            <Heading variant="label">{t("approach.heading")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-8">
            <div className="space-y-6 text-body text-text-secondary">
              {t("approach.body")
                .split("\n\n")
                .map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
            </div>
          </MotionWrapper>
        </Container>
      </Section>
    </PageLayout>
  );
}
