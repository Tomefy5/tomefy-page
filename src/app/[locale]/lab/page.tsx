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
  return generatePageMetadata({ locale, namespace: "LabPage", path: "/lab" });
}

export default async function LabPage() {
  const t = await getTranslations("LabPage");
  const items = t.raw("items") as {
    title: string;
    description: string;
    status: string;
    tags: string[];
    github?: string;
  }[];

  return (
    <PageLayout>
      <Section>
        <Container>
          <MotionWrapper variant="fadeInUp">
            <div className="flex flex-col items-start gap-4">
              <Heading variant="label">{t("title")}</Heading>
              <Heading variant="display" className="mt-2">
                {t("title")}
              </Heading>
            </div>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-6 max-w-2xl">
            <p className="text-body text-text-secondary">
              {t("description")}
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
                        "radial-gradient(circle at center, var(--color-accent-secondary-subtle), transparent 70%)",
                    }}
                  />
                  <Badge
                    variant="accent"
                    className="absolute top-4 left-4 z-10"
                  >
                    {item.status}
                  </Badge>
                  <h3 className="heading-card mt-8 text-text-primary transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="caption mt-3 text-text-secondary">
                    {item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="muted">
                        {tag}
                      </Badge>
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
