import type { Locale } from "@/data/portfolio";
import { portfolioData } from "@/data/portfolio";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { Experience } from "./Experience";
import { Education } from "./Education";
import { Skills } from "./Skills";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

interface PortfolioViewProps {
  locale: Locale;
}

export function PortfolioView({ locale }: PortfolioViewProps) {
  const content = portfolioData[locale];

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#481922] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {content.skipToContent}
      </a>

      <Header locale={locale} content={content} />

      <main id="main-content" className="flex-1">
        <Hero content={content.hero} />
        <Projects content={content.projects} />
        <Experience content={content.experience} />
        <Education content={content.education} />
        <Skills content={content.skills} />
        <Contact content={content.contact} />
      </main>

      <Footer locale={locale} content={content} />
    </div>
  );
}
