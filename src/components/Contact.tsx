import type { ContactLink, PortfolioContent } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "./Icons";

interface ContactProps {
  content: PortfolioContent["contact"];
}

function ContactIcon({ id }: { id: ContactLink["id"] }) {
  switch (id) {
    case "email":
      return <MailIcon className="h-5 w-5" />;
    case "phone":
      return <PhoneIcon className="h-5 w-5" />;
    case "whatsapp1":
    case "whatsapp2":
      return <MessageCircleIcon className="h-5 w-5" />;
    case "github":
      return <GithubIcon className="h-5 w-5" />;
    case "linkedin":
      return <LinkedinIcon className="h-5 w-5" />;
  }
}

export function Contact({ content }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="contact-title"
          className="text-2xl font-bold tracking-tight text-fg sm:text-3xl"
        >
          {content.title}
        </h2>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex h-full items-start gap-3.5 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-primary"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <ContactIcon id={link.id} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
                    <span>{link.label}</span>
                    {link.external && (
                      <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted transition-colors group-hover:text-primary" />
                    )}
                  </span>
                  <span className="mt-1 block break-all text-sm font-medium text-fg group-hover:text-primary">
                    {link.value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
