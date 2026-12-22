import Image from "next/image";
import type { PortfolioContent } from "@/data/portfolio";
import { ArrowUpRightIcon, MapPinIcon } from "./Icons";

interface HeroProps {
  content: PortfolioContent["hero"];
}

export function Hero({ content }: HeroProps) {
  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="border-b border-line py-14 sm:py-20"
    >
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-10 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-muted">
            <MapPinIcon className="h-4 w-4 text-primary" />
            <span>{content.location}</span>
          </p>

          <h1
            id="hero-title"
            className="mt-3 text-3xl font-bold tracking-tight text-fg sm:text-5xl"
          >
            {content.name}
          </h1>

          <p className="mt-2 text-lg font-medium text-primary sm:text-xl">
            {content.role}
          </p>

          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            {content.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projets"
              className="inline-flex items-center justify-center rounded-md bg-[#481922] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#64212e] dark:bg-[#e3a7b2] dark:text-[#181214] dark:hover:bg-[#f0c2ca]"
            >
              {content.ctaProjects}
            </a>
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-primary hover:text-primary"
            >
              <span>{content.ctaCv}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="w-36 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface-muted sm:w-44 md:w-56">
          <Image
            src="/images/portrait.webp"
            alt={content.portraitAlt}
            width={960}
            height={886}
            priority
            sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 224px"
            className="aspect-square w-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
