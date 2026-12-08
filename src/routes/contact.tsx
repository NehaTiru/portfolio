import { createFileRoute } from "@tanstack/react-router";

import { Page, TextLink } from "@/components/portfolio/Section";
import { profile } from "@/content/portfolio";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "/contact",
      "Contact — Neha Tirunagiri",
      "Get in touch with Neha Tirunagiri about technical program management, engineering management, AI research and technology leadership opportunities.",
    ),
  component: Contact,
});

function Contact() {
  return (
    <Page index="06" title="Contact">
      <p className="max-w-2xl font-display text-3xl leading-snug sm:text-4xl">
        Open to opportunities in technical program management, engineering management, AI research
        and technology leadership.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-10 inline-block break-all border-b border-accent pb-1 font-display text-2xl transition-colors hover:border-primary hover:text-primary sm:text-3xl"
      >
        {profile.email}
      </a>
      <p className="mt-6 text-sm text-muted-foreground">{profile.location}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href={`mailto:${profile.email}`}
          className="bg-primary px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-85"
        >
          Send an email
        </a>
        {profile.links.map((l) => (
          <TextLink key={l.href} href={l.href}>
            {l.label}
          </TextLink>
        ))}
      </div>
    </Page>
  );
}
