"use client";

import { useState } from "react";
import Link from "next/link";
import type { PortfolioContent, Locale } from "@/data/portfolio";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./Icons";

interface HeaderProps {
  locale: Locale;
  content: PortfolioContent;
}

export function Header({ locale, content }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#projets", label: content.nav.projects },
    { href: "#experiences", label: content.nav.experience },
    { href: "#formation", label: content.nav.education },
    { href: "#competences", label: content.nav.skills },
    { href: "#contact", label: content.nav.contact },
  ];

  const homeHref = locale === "fr" ? "/" : "/en";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={homeHref}
          className="flex items-center gap-2.5 font-semibold text-fg transition-colors hover:text-primary"
        >
          <Logo className="h-8 w-8 shrink-0" />
          <span className="text-sm sm:text-base whitespace-nowrap">
            {content.hero.name}
          </span>
        </Link>

        <nav
          aria-label={content.nav.label}
          className="hidden md:flex md:items-center md:gap-4 lg:gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-muted transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={content.nav.switchLangHref}
            hrefLang={locale === "fr" ? "en" : "fr"}
            aria-label={content.nav.switchLangLabel}
            className="inline-flex h-9 items-center justify-center rounded-md border border-line bg-surface px-3 text-xs font-semibold text-fg transition-colors hover:border-primary hover:text-primary"
          >
            {content.nav.switchLangText}
          </Link>

          <ThemeToggle
            toDarkLabel={content.nav.themeToDark}
            toLightLabel={content.nav.themeToLight}
          />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? content.nav.menuClose : content.nav.menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-fg transition-colors hover:border-primary hover:text-primary md:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={content.nav.label}
          className="border-t border-line bg-surface md:hidden"
        >
          <ul className="mx-auto flex max-w-5xl flex-col px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-primary-soft hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
