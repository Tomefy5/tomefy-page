"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { duration, easing } from "@/lib/animations";

const LocaleSwitcher = dynamic(() => import("../LocaleSwitcher"), {
  ssr: true,
});

const navItems: {
  href: string;
  translationKey: string;
  exact?: boolean;
  label?: string;
}[] = [
  { href: "", translationKey: "Home", exact: true },
  { href: "about", translationKey: "About" },
  { href: "work", translationKey: "Work" },
  { href: "lab", translationKey: "Lab" },
  { href: "entrepreneurship", translationKey: "Entrepreneurship" },
  { href: "notes", translationKey: "Notes" },
  { href: "contact", translationKey: "Contact" },
];

const menuVariants = {
  hidden: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: easing.gentle },
  },
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setMobileOpen(false);
    hamburgerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }

      if (e.key === "Tab" && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, close]);

  const isLinkActive = (href: string, exact?: boolean) => {
    const path = `/${locale}/${href}`;
    if (exact) return pathname === `/${locale}` || pathname === path;
    const segments = pathname.split("/").filter(Boolean);
    const targetSegments = path.split("/").filter(Boolean);
    if (targetSegments.length > segments.length) return false;
    return targetSegments.every((s, i) => segments[i] === s);
  };

  function handleNav() {
    close();
  }

  return (
    <header
      className={`fixed inset-x-4 top-4 z-50 rounded-2xl border transition-all duration-500 ${
        scrolled
          ? "border-border-glass bg-bg-primary/60 shadow-[0_12px_48px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
          : "border-border-glass/50 bg-bg-primary/40 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-xl"
      }`}
    >
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 md:px-6 md:py-3">
        <Link
          href={`/${locale}`}
          className="relative flex items-center gap-1.5 transition-all duration-200 hover:opacity-80 group"
          onClick={handleNav}
          aria-label="Tomefy Home"
        >
          <Image
            src="/images/logo-alone.webp"
            alt=""
            width={72}
            height={48}
            className="h-10 w-auto md:h-12 group-hover:scale-105 transition-transform duration-200"
            sizes="72px"
            priority
          />
          <span className="brand-text text-accent group-hover:text-accent-hover transition-colors">
            TOMEFY
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex md:items-center md:gap-0.5"
        >
          {navItems.map(({ href, translationKey, exact = false }) => {
            const active = isLinkActive(href, exact);
            return (
              <motion.div
                key={translationKey}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <Link
                  href={`/${locale}/${href}`}
                  className={`nav-link relative rounded-lg px-3 py-1.5 transition-all duration-200 ${
                    active
                      ? "text-accent"
                      : "text-text-secondary hover:text-text-primary"
                  }`}
                  aria-current={active ? "page" : undefined}
                  onClick={handleNav}
                >
                  {t(`${translationKey}.title`)}
                  <span
                    className={`absolute -bottom-1 left-3 right-3 h-px rounded-full transition-all duration-300 ${
                      active
                        ? "bg-accent scale-x-100"
                        : "bg-accent/40 scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LocaleSwitcher />
          </div>

          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="relative flex md:hidden h-[44px] w-[44px] items-center justify-center rounded-lg transition-colors hover:bg-accent-glass"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: mobileOpen ? 90 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-1"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="h-px w-4 bg-text-secondary transition-all duration-200"
                  initial={{
                    scaleX: 1,
                    translateY: mobileOpen ? 0 : (i - 1) * 5.5,
                    rotate: mobileOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                    opacity: mobileOpen && i === 1 ? 0 : 1,
                  }}
                  animate={{
                    scaleX: 1,
                    translateY: mobileOpen ? 0 : (i - 1) * 5.5,
                    rotate: mobileOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                    opacity: mobileOpen && i === 1 ? 0 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                />
              ))}
            </motion.div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={menuVariants.hidden}
            animate={menuVariants.visible}
            exit={menuVariants.hidden}
            className="overflow-hidden"
          >
            <nav
              aria-label="Mobile navigation"
              ref={menuRef}
              className="border-t border-border-glass px-5 pb-4 pt-3 md:px-6"
            >
              {navItems.map(({ href, translationKey, exact = false }) => {
                const active = isLinkActive(href, exact);
                return (
                  <motion.div
                    key={translationKey}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05, ease: easing.gentle }}
                  >
                    <Link
                      href={`/${locale}/${href}`}
                      onClick={handleNav}
                      className={`nav-link flex min-h-[44px] items-center rounded-lg px-4 py-2 transition-all duration-200 ${
                        active
                          ? "bg-accent text-bg-primary"
                          : "text-text-secondary hover:bg-accent-glass hover:text-text-primary"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {t(`${translationKey}.title`)}
                    </Link>
                  </motion.div>
                );
              })}
              <div className="border-t border-border-glass pt-4 mt-3">
                <LocaleSwitcher />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
