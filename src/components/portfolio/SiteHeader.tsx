import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { pages, profile } from "@/content/portfolio";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 lg:px-10">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="shrink-0 font-display text-2xl font-medium tracking-tight text-foreground"
        >
          {profile.name}
        </Link>
        <nav aria-label="Main" className="hidden gap-6 min-[900px]:flex lg:gap-8">
          {pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              activeOptions={{ exact: true }}
              className="border-b border-transparent pb-1 text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "border-primary! text-primary! font-medium" }}
            >
              {page.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="-mr-2 p-2 text-foreground min-[900px]:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-border px-6 py-4 min-[900px]:hidden">
          <ul className="flex flex-col">
            {pages.map((page) => (
              <li key={page.to}>
                <Link
                  to={page.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="block border-l-2 border-transparent py-3 pl-4 text-sm uppercase tracking-[0.18em] text-muted-foreground"
                  activeProps={{ className: "border-primary! text-primary! font-medium" }}
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
