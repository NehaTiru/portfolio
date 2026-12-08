import type { ReactNode } from "react";

/** Shared page frame: small index number and serif title on the left, content on the right. */
export function Page({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:py-24 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 lg:px-10">
      <header className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-xs tracking-[0.2em] text-muted-foreground">{index}</p>
        <h1 className="mt-3 font-display text-5xl font-medium leading-tight text-foreground">
          {title}
        </h1>
        <span aria-hidden className="mt-6 block h-px w-12 bg-accent" />
      </header>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <p className="mt-4 text-xs uppercase tracking-[0.14em] text-muted-foreground">
      {items.join("  ·  ")}
    </p>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="border-b border-accent pb-0.5 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {children}
    </a>
  );
}
