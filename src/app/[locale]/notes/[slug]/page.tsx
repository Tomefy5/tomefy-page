import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { generatePageMetadata } from "@/lib/metadata";
import { Container, Section, Heading, MotionWrapper, PageLayout } from "@/components/ui";
import MDXRenderer from "@/components/ui/MDXRenderer";
import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

type Props = { params: Promise<{ locale: string; slug: string }> };

const notesDir = path.join(process.cwd(), "content", "notes");

async function getNote(locale: string, slug: string) {
  try {
    const fullPath = path.join(notesDir, `${slug}.mdx`);
    const source = await fs.readFile(fullPath, "utf8");
    const { data, content } = matter(source);
    return {
      slug,
      title: (data.title as Record<string, string>)?.[locale] || (data.title as string),
      date: data.date,
      excerpt: (data.excerpt as Record<string, string>)?.[locale] || (data.excerpt as string),
      source: content,
    };
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  const slugs = [
    "why-agents-not-chatbots",
    "hidden-cost-prompt-engineering",
    "automation-first-vs-ai-first",
    "building-observable-agent-systems",
    "case-for-specialized-agents",
  ];
  return slugs.flatMap((slug) => [
    { locale: "en", slug },
    { locale: "fr", slug },
  ]);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata({ locale, namespace: "NotesPage", path: "/notes" });
}

export default async function NotePage({ params }: Props) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "NotesPage" });
  const note = await getNote(locale, slug as string);

  if (!note) {
    notFound();
  }

  return (
    <PageLayout>
      <Section>
        <Container className="max-w-3xl">
          <MotionWrapper variant="fadeInUp">
            <Heading variant="display" as="h1">
              {note.title}
            </Heading>
            <p className="meta mt-4 text-text-tertiary">
              {note.date}
            </p>
          </MotionWrapper>
          <MotionWrapper variant="fadeInUp" delay={0.1} className="mt-8">
            <MDXRenderer source={note.source} className="prose" />
          </MotionWrapper>
        </Container>
      </Section>
    </PageLayout>
  );
}
