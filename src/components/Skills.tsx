import type { PortfolioContent } from "@/data/portfolio";

interface SkillsProps {
  content: PortfolioContent["skills"];
}

export function Skills({ content }: SkillsProps) {
  return (
    <section
      id="competences"
      aria-labelledby="skills-title"
      className="border-b border-line py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="skills-title"
          className="text-2xl font-bold tracking-tight text-fg sm:text-3xl"
        >
          {content.title}
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.groups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-line bg-surface p-5"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-surface-muted px-2.5 py-1 text-sm text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
