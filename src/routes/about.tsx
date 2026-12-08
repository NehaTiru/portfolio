import { createFileRoute } from "@tanstack/react-router";

import { Page } from "@/components/portfolio/Section";
import { highlights, profile, stats } from "@/content/portfolio";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "/about",
      "About — Neha Tirunagiri",
      "About Neha Tirunagiri: computer science student at Iowa State University, software developer and AI researcher, with awards and recognition.",
    ),
  component: About,
});

function About() {
  return (
    <Page index="01" title="About">
      <p className="max-w-2xl text-lg leading-relaxed text-foreground/85">{profile.bio}</p>
      <figure className="mt-10 max-w-2xl border-l-2 border-accent bg-secondary px-6 py-6">
        <blockquote className="font-display text-2xl italic leading-snug">
          “{profile.quote.text}”
        </blockquote>
        <figcaption className="mt-3 text-sm text-muted-foreground">
          — {profile.quote.author}
        </figcaption>
      </figure>

      <dl className="mt-14 grid grid-cols-3 gap-6 border-y border-border py-8">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="font-display text-4xl font-medium text-primary sm:text-5xl">
              {s.value}
            </dd>
            <dt className="mt-2 text-xs leading-snug text-muted-foreground sm:text-sm">
              {s.label}
            </dt>
          </div>
        ))}
      </dl>

      <h2 className="mt-14 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Recognition
      </h2>
      <ul className="mt-4 divide-y divide-border">
        {highlights.map((h) => (
          <li key={h} className="py-4 text-base">
            {h}
          </li>
        ))}
      </ul>
    </Page>
  );
}
