import { TextLink } from "@/components/portfolio/Section";
import { profile } from "@/content/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p className="text-xs text-muted-foreground">© {profile.name}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {profile.links.map((l) => (
            <TextLink key={l.href} href={l.href}>
              {l.label}
            </TextLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
