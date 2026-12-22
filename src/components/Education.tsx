import Image from "next/image";
import type { PortfolioContent } from "@/data/portfolio";

interface EducationProps {
  content: PortfolioContent["education"];
}

export function Education({ content }: EducationProps) {
  return (
    <section
      id="formation"
      aria-labelledby="education-title"
      className="border-b border-line py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="education-title"
          className="text-2xl font-bold tracking-tight text-fg sm:text-3xl"
        >
          {content.title}
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-line bg-surface p-6"
            >
              {item.logo && (
                <div className="mb-4 flex h-12 w-24 items-center justify-center rounded-md border border-line bg-white px-2.5 py-1.5">
                  <Image
                    src={item.logo.src}
                    alt={item.logo.alt}
                    width={item.logo.width}
                    height={item.logo.height}
                    sizes="80px"
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              <h3 className="text-base font-semibold text-fg">{item.degree}</h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {item.school}
              </p>
              <p className="mt-2 text-sm text-muted">
                {item.period}
                {item.distinction ? ` · ${item.distinction}` : ""}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
