import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/metadata";
import {
  Container,
  Section,
  Heading,
  Badge,
  MotionWrapper,
  Card,
  PageLayout,
} from "@/components/ui";

type Props = { params: Promise<{ locale: string }> };

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({
    locale,
    namespace: "EntrepreneurshipPage",
    path: "/entrepreneurship",
  });
}

export default async function EntrepreneurshipPage() {
  const t = await getTranslations("EntrepreneurshipPage");
  const items = t.raw("items") as {
    title: string;
    description: string;
    tags: string[];
    year: string;
  }[];

  return (
    <PageLayout>
      <Section>
        <Container>
          <MotionWrapper variant="fadeInUp">
            <Heading variant="label">{t("title")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-6 max-w-3xl">
            <Heading variant="display">{t("hero.heading")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.2} className="mt-8 max-w-2xl">
            <p className="text-body text-text-secondary">
              {t("hero.body")}
            </p>
          </MotionWrapper>
        </Container>
      </Section>

      <Section decorated>
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <MotionWrapper
                key={item.title}
                variant="fadeInUp"
                delay={i * 0.08}
                staggerChildren={0.04}
              >
                <Card as="article" className="group relative overflow-hidden">
                  <div
                    className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(circle at center, var(--color-accent-emerald-subtle), transparent 70%)",
                    }}
                  />
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-glass">
                    <h3 className="heading-card min-w-0 text-text-primary transition-colors group-hover:text-accent">
                      {item.title}
                    </h3>
                    <span className="meta shrink-0 tabular-nums text-text-tertiary">
                      {item.year}
                    </span>
                  </div>
                  <p className="caption mt-3 text-text-secondary">
                    {item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-3xl">
          <MotionWrapper variant="fadeInUp">
            <Heading variant="label">{t("philosophy.heading")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-8">
            <p className="text-body-lg text-text-secondary md:text-xl md:leading-relaxed">
              {t("philosophy.body")}
            </p>
          </MotionWrapper>
        </Container>
      </Section>
    </PageLayout>
  );
}
