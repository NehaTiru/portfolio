import { createFileRoute } from "@tanstack/react-router";

import { Page, Tags, TextLink } from "@/components/portfolio/Section";
import { projects } from "@/content/portfolio";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead(
      "/projects",
      "Projects — Neha Tirunagiri",
      "Software, data and AI projects by Neha Tirunagiri, with descriptions, technologies used and links.",
    ),
  component: Projects,
});

function Projects() {
  return (
    <Page index="03" title="Projects">
      <div className="space-y-16">
        {projects.map((p) => (
          <article
            key={p.title}
            className="grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-10"
          >
            <img
              src={p.image}
              alt={p.title}
              width={1248}
              height={832}
              loading="lazy"
              className="aspect-[3/2] w-full border border-border object-cover saturate-50"
            />
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {p.association} · {p.date}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight">{p.title}</h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-foreground/85">
                {p.description}
              </p>
              <Tags items={p.stack} />
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {p.links.map((l) => (
                  <TextLink key={l.href} href={l.href}>
                    {l.label}
                  </TextLink>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}
