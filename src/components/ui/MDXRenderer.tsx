"use client";

import { MDXRemote } from "next-mdx-remote/rsc";
import { MDXProvider } from "@mdx-js/react";

type MDXRendererProps = {
  source: string;
  className?: string;
};

const components = {
  h2: (props: { children: React.ReactNode; className?: string }) => (
    <h2 className="heading-section text-text-primary mt-12 mb-4 {props.className}" {...props}>
      {props.children}
    </h2>
  ),
  h3: (props: { children: React.ReactNode; className?: string }) => (
    <h3 className="heading-card text-text-primary mt-8 mb-3 {props.className}" {...props}>
      {props.children}
    </h3>
  ),
  p: (props: { children: React.ReactNode; className?: string }) => (
    <p className="text-body text-text-secondary {props.className}" {...props}>
      {props.children}
    </p>
  ),
  a: (props: { children: React.ReactNode; href?: string; className?: string }) => (
    <a
      href={props.href}
      className="text-accent underline underline-offset-2 decoration-accent/30 transition-colors hover:decoration-accent {props.className}"
      {...props}
    >
      {props.children}
    </a>
  ),
  ul: (props: { children: React.ReactNode; className?: string }) => (
    <ul className="list-disc pl-5 space-y-1 text-body text-text-secondary {props.className}" {...props}>
      {props.children}
    </ul>
  ),
  ol: (props: { children: React.ReactNode; className?: string }) => (
    <ol className="list-decimal pl-5 space-y-1 text-body text-text-secondary {props.className}" {...props}>
      {props.children}
    </ol>
  ),
  li: (props: { children: React.ReactNode; className?: string }) => (
    <li className="my-1 {props.className}" {...props}>
      {props.children}
    </li>
  ),
  blockquote: (props: { children: React.ReactNode; className?: string }) => (
    <blockquote className="border-l-2 border-accent/40 pl-5 italic text-text-tertiary my-4 {props.className}" {...props}>
      {props.children}
    </blockquote>
  ),
  code: (props: { children: React.ReactNode; className?: string }) => (
    <code className="rounded bg-bg-elevated px-1.5 py-0.5 caption font-mono text-accent {props.className}" {...props}>
      {props.children}
    </code>
  ),
  pre: (props: { children: React.ReactNode; className?: string }) => (
    <pre className="rounded-xl bg-bg-elevated p-4 overflow-x-auto my-4 {props.className}" {...props}>
      {props.children}
    </pre>
  ),
};

export default function MDXRenderer({ source, className }: MDXRendererProps) {
  return (
    <MDXProvider components={components}>
      <div className={className}>
        <MDXRemote source={source} />
      </div>
    </MDXProvider>
  );
}
