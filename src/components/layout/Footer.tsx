import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { Container, Divider, MagneticButton } from "@/components/ui";
import { socialLinks } from "@/lib/constants";

export default async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations();

  return (
    <footer className="relative overflow-x-hidden border-t border-border-primary bg-accent-glass">
      {/* Subtle glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[600px] -translate-x-1/2 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--color-accent-glow), transparent 70%)",
        }}
      />

      <Container className="py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href={`/${locale}`}
              className="brand-text inline-block text-accent transition-colors duration-200 hover:text-accent-hover group"
            >
              TOMEFY
              <span
                className="ml-1 text-xs text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                AI & Automation
              </span>
            </Link>
            <p className="caption max-w-xs text-text-tertiary">
              AI Automation &amp; AI Agent Engineering.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="label-section mb-5">
              {t("Footer.pages")}
            </h4>
            <ul className="space-y-3">
              {["", "work", "lab", "about", "contact"].map((href) => {
                const key =
                  href === ""
                    ? "Home"
                    : href.charAt(0).toUpperCase() + href.slice(1);
                return (
                  <li key={href}>
                    <Link
                      href={`/${locale}/${href}`}
                      className="nav-link inline-block text-text-secondary transition-all duration-200 hover:text-accent hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
                    >
                      {t(`${key}.title`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Services / Expertise */}
          <div>
            <h4 className="label-section mb-5">
              {locale === "fr" ? "Expertise" : "Expertise"}
            </h4>
            <ul className="space-y-3">
              {[
                { key: "AI Agent Engineering", fr: "Ingénierie d'Agents IA" },
                { key: "Workflow Automation", fr: "Automatisation de Workflows" },
                { key: "System Architecture", fr: "Architecture Système" },
                { key: "LLM Integration", fr: "Intégration LLM" },
              ].map(({ key, fr }) => (
                <li key={key}>
                  <Link
                    href={`/${locale}/about`}
                    className="nav-link inline-block text-text-secondary transition-all duration-200 hover:text-accent hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
                  >
                    {locale === "fr" ? fr : key}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="label-section mb-5">
              {t("Footer.connect")}
            </h4>
            <ul className="space-y-3">
              {socialLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link inline-block text-text-secondary transition-all duration-200 hover:text-accent hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Divider accent className="my-12" />

        <div className="meta flex flex-col items-center justify-between gap-4 text-text-tertiary md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Tomefy. {t("Footer.rights")}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[0.625rem] tracking-widest uppercase">
              {locale === "fr" ? "FR / EN" : "EN / FR"}
            </span>
            <Link
              href={`/${locale === "fr" ? "en" : "fr"}`}
              className="text-accent hover:text-accent-hover transition-colors duration-200 font-medium"
            >
              {locale === "fr" ? "English" : "Français"}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
