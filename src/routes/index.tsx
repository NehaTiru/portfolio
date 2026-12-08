import { Link, createFileRoute } from "@tanstack/react-router";

import { TextLink } from "@/components/portfolio/Section";
import { pages, profile } from "@/content/portfolio";
import { pageHead } from "@/lib/page-head";
import WelcomeAudio from "@/components/portfolio/WelcomeAudio";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "/",
      "Neha Tirunagiri — Software Developer & AI Researcher",
      "Portfolio of Neha Tirunagiri: computer science at Iowa State University, software development, AI research, projects, education and certifications.",
    ),
  component: Home,
});

function Home() {
  return (
    <>
    <WelcomeAudio />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[minmax(0,1fr)_20rem] md:py-28 lg:gap-20 lg:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {profile.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-6xl font-medium leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            {profile.name}
          </h1>
          <p className="mt-8 font-display text-2xl italic leading-snug text-foreground/80 sm:text-3xl">
            {profile.tagline}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            {profile.positioning}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              to="/contact"
              className="bg-primary px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-85"
            >
              Get in touch
            </Link>
            {profile.links.slice(0, 2).map((l) => (
              <TextLink key={l.href} href={l.href}>
                {l.label}
              </TextLink>
            ))}
          </div>
        </div>
        <img
          src={profile.portrait}
          alt="Portrait of Neha Tirunagiri"
          width={1024}
          height={1008}
          fetchPriority="high"
          className="aspect-[4/5] w-full max-w-xs border border-accent object-cover md:max-w-none"
        />
      </div>

      <nav aria-label="Pages" className="border-t border-border bg-secondary">
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 px-6 py-10 sm:grid-cols-3 lg:grid-cols-6 lg:px-10">
          {pages
            .filter((page) => page.to !== "/")
            .map((page) => (
              <li key={page.to}>
                <Link
                  to={page.to}
                  className="group block border-t border-accent py-5 transition-colors hover:border-primary"
                >
                  <span className="text-xs tracking-[0.2em] text-muted-foreground">
                    {page.index}
                  </span>
                  <span className="mt-2 block font-display text-2xl font-medium transition-colors group-hover:text-primary">
                    {page.label}
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}
