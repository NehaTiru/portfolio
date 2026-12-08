import { createFileRoute } from "@tanstack/react-router";

import { Page, Tags } from "@/components/portfolio/Section";
import { experience } from "@/content/portfolio";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/experience")({
  head: () =>
    pageHead(
      "/experience",
      "Experience — Neha Tirunagiri",
      "Professional, research and leadership experience of Neha Tirunagiri, software developer and AI researcher.",
    ),
  component: Experience,
});

function Experience() {
  return (
    <Page index="02" title="Experience">
      <div className="space-y-16">
        {experience.map((g) => (
          <section key={g.group}>
            <h2 className="border-b border-accent pb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {g.group}
            </h2>
            <div className="divide-y divide-border">
              {g.roles.map((r) => (
                <article key={r.title + r.org} className="py-8">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-display text-2xl font-medium leading-tight">{r.title}</h3>
                    <p className="shrink-0 text-sm text-muted-foreground">{r.period}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {r.org} · {r.location}
                  </p>
                  <ul className="mt-4 max-w-2xl space-y-2 text-[0.95rem] leading-relaxed text-foreground/85">
                    {r.points.map((p) => (
                      <li key={p} className="grid grid-cols-[1rem_minmax(0,1fr)]">
                        <span aria-hidden className="text-primary">
                          –
                        </span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <Tags items={r.tags} />
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Page>
  );
}
