import Link from "next/link";
import type { Locale, PortfolioContent } from "@/data/portfolio";
import { Logo } from "./Logo";

interface FooterProps {
  locale: Locale;
  content: PortfolioContent;
}

export function Footer({ locale, content }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <Logo className="h-7 w-7 shrink-0" />
          <span>
            © {year} {content.footer.copyright} · {content.footer.location}
          </span>
        </div>

        <Link
          href={content.nav.switchLangHref}
          hrefLang={locale === "fr" ? "en" : "fr"}
          aria-label={content.nav.switchLangLabel}
          className="font-medium text-fg transition-colors hover:text-primary"
        >
          {locale === "fr" ? "English" : "Français"}
        </Link>
      </div>
    </footer>
  );
}
