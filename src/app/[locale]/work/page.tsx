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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, namespace: "WorkPage", path: "/work" });
}

export default async function WorkPage() {
  const t = await getTranslations("WorkPage");
  const items = t.raw("items") as {
    title: string;
    description: string;
    tags: string[];
    year: string;
    github?: string;
  }[];

  // Extract unique tags for filter
  const allTags = Array.from(
    new Set(items.flatMap((item) => item.tags)),
  ).sort();

  return (
    <PageLayout>
      <Section>
        <Container>
          <MotionWrapper variant="fadeInUp">
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <Heading variant="label">{t("title")}</Heading>
                <Heading variant="display" className="mt-2">
                  {t("title")}
                </Heading>
              </div>
              <p className="text-body text-text-secondary max-w-2xl">
                {t("description")}
              </p>
            </div>
          </MotionWrapper>
        </Container>
      </Section>

      <Section decorated>
        <Container>
          {/* Tag filters */}
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mb-12">
            <div className="flex flex-wrap gap-3">
              {allTags.map((tag) => (
                <Badge
                  key={tag}
                  variant="muted"
                  className="cursor-pointer hover:border-accent/40 hover:text-accent transition-all duration-200"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </MotionWrapper>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <MotionWrapper
                key={item.title}
                variant="fadeInUp"
                delay={i * 0.08}
                staggerChildren={0.04}
              >
                <Card as="article" className="group relative overflow-hidden">
                  {/* Decorative glow on hover */}
                  <div
                    className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "radial-gradient(circle at center, var(--color-accent-glow), transparent 70%)",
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
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                    {item.github && (
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="meta ml-auto text-text-tertiary transition-colors hover:text-accent"
                      >
                        GitHub →
                      </a>
                    )}
                  </div>
                </Card>
              </MotionWrapper>
            ))}
          </div>
        </Container>
      </Section>
    </PageLayout>
  );
}
