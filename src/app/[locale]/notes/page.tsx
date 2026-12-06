import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/metadata";
import { Container, Section, Heading, MotionWrapper, Card, PageLayout } from "@/components/ui";
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

type Props = { params: Promise<{ locale: string }> };

const notesDir = path.join(process.cwd(), "content", "notes");

async function getNotes(locale: string) {
  try {
    const files = await fs.readdir(notesDir);
    const mdxFiles = files.filter((f) => f.endsWith(".mdx"));

    const notes = await Promise.all(
      mdxFiles.map(async (file) => {
        const fullPath = path.join(notesDir, file);
        const source = await fs.readFile(fullPath, "utf8");
        const { data, content } = matter(source);
        const slug = file.replace(/\.mdx$/, "");
        return {
          slug,
          title: (data.title as Record<string, string>)?.[locale] || (data.title as string),
          date: data.date,
          excerpt: (data.excerpt as Record<string, string>)?.[locale] || (data.excerpt as string),
        };
      }),
    );

    return notes.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  } catch {
    return [];
  }
}

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, namespace: "NotesPage", path: "/notes" });
}

export default async function NotesPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("NotesPage");
  const notes = await getNotes(locale);

  return (
    <PageLayout>
      <Section>
        <Container>
          <MotionWrapper variant="fadeInUp">
            <Heading variant="display">{t("title")}</Heading>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-6 max-w-2xl">
            <p className="text-body text-text-secondary">
              {t("description")}
            </p>
          </MotionWrapper>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-6">
            {notes.map((note) => (
              <MotionWrapper
                key={note.slug}
                variant="fadeInUp"
                delay={notes.indexOf(note) * 0.08}
              >
                <Card as="article" className="group">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-glass">
                    <h3 className="heading-card min-w-0 text-text-primary transition-colors group-hover:text-accent">
                      {note.title}
                    </h3>
                    <span className="meta shrink-0 tabular-nums text-text-tertiary">
                      {note.date}
                    </span>
                  </div>
                  <p className="caption mt-3 text-text-secondary">
                    {note.excerpt}
                  </p>
                  <a
                    href={`/${locale}/notes/${note.slug}`}
                    className="mt-4 inline-block nav-link text-accent hover:text-accent-hover transition-colors duration-200"
                  >
                    {locale === "fr" ? "Lire la suite →" : "Read more →"}
                  </a>
                </Card>
              </MotionWrapper>
            ))}
            {notes.length === 0 && (
              <MotionWrapper variant="fadeInUp">
                <div className="text-center py-12">
                  <p className="text-text-tertiary">
                    {locale === "fr" ? "Aucune note pour le moment." : "No notes yet."}
                  </p>
                </div>
              </MotionWrapper>
            )}
          </div>
        </Container>
      </Section>
    </PageLayout>
  );
}
