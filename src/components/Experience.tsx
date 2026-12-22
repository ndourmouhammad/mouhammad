import Image from "next/image";
import type { PortfolioContent } from "@/data/portfolio";

interface ExperienceProps {
  content: PortfolioContent["experience"];
}

export function Experience({ content }: ExperienceProps) {
  return (
    <section
      id="experiences"
      aria-labelledby="experience-title"
      className="border-b border-line py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="experience-title"
          className="text-2xl font-bold tracking-tight text-fg sm:text-3xl"
        >
          {content.title}
        </h2>

        <div className="mt-8 space-y-6">
          {content.items.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-line bg-surface p-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  {item.logo && (
                    <div className="inline-flex h-10 w-fit items-center rounded-md border border-line bg-white px-2.5 py-1">
                      <Image
                        src={item.logo.src}
                        alt={item.logo.alt}
                        width={item.logo.width}
                        height={item.logo.height}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-fg">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-primary">
                      {item.company}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted sm:text-right">
                  {item.period}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
