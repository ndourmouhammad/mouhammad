import Image from "next/image";
import type { PortfolioContent } from "@/data/portfolio";
import { ArrowUpRightIcon, GithubIcon } from "./Icons";

interface ProjectsProps {
  content: PortfolioContent["projects"];
}

export function Projects({ content }: ProjectsProps) {
  return (
    <section
      id="projets"
      aria-labelledby="featured-projects-title"
      className="border-b border-line py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="featured-projects-title"
          className="text-2xl font-bold tracking-tight text-fg sm:text-3xl"
        >
          {content.featuredTitle}
        </h2>

        <div className="mt-8 space-y-6">
          {content.featured.map((project) => {
            const isRepo = project.linkKind === "repo";
            return (
              <article
                key={project.id}
                className="rounded-xl border border-line bg-surface p-6 transition-colors hover:border-primary/50"
              >
                {project.image && (
                  <div className="mb-5 overflow-hidden rounded-lg border border-line bg-surface-muted">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(max-width: 768px) 100vw, 960px"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-fg">
                      {project.name}
                    </h3>
                    <p className="mt-1 inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
                      <span className="sr-only">
                        {content.labels.status} :{" "}
                      </span>
                      {project.status}
                    </p>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-line bg-bg px-3.5 py-2 text-sm font-medium text-fg transition-colors hover:border-primary hover:text-primary"
                  >
                    {isRepo && <GithubIcon className="h-4 w-4" />}
                    <span>
                      {isRepo
                        ? content.labels.sourceCode
                        : content.labels.liveSite}
                    </span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-fg sm:text-base">
                  {project.problem}
                </p>

                <dl className="mt-5">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {content.labels.role}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {project.role}
                  </dd>
                </dl>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                    {content.labels.technologies}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line bg-surface-muted px-2.5 py-1 text-xs font-medium text-fg"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <h2
          id="other-projects-title"
          className="mt-16 text-2xl font-bold tracking-tight text-fg sm:text-3xl"
        >
          {content.otherTitle}
        </h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.others.map((project) => {
            const isRepo = project.linkKind === "repo";
            return (
              <article
                key={project.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-primary/50"
              >
                {project.image && (
                  <div
                    className={`flex h-40 w-full items-center justify-center overflow-hidden border-b border-line ${
                      project.id === "kaay-entreprendre"
                        ? "bg-white p-6"
                        : "bg-surface-muted"
                    }`}
                  >
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      className={
                        project.id === "kaay-entreprendre"
                          ? "h-full w-full object-contain"
                          : "h-full w-full object-cover"
                      }
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold text-fg">
                    {project.name}
                  </h3>

                  {project.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                  )}

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-line bg-surface-muted px-2 py-0.5 text-xs text-fg"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
                    >
                      {isRepo && <GithubIcon className="h-4 w-4" />}
                      <span>
                        {isRepo
                          ? content.labels.sourceCode
                          : content.labels.liveSite}
                      </span>
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
