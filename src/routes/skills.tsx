import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/portfolio/Section";
import { skills } from "@/content/portfolio";
import { pageHead } from "@/lib/page-head";

import {
  ClipboardList,
  Code2,
  Layers,
  Brain,
  BarChart3,
  Cloud,
} from "lucide-react";

export const Route = createFileRoute("/skills")({
  head: () =>
    pageHead(
      "/skills",
      "Skills — Neha Tirunagiri",
      "Technical, analytical, and management skills.",
    ),
  component: Skills,
});

const icons = [
  ClipboardList,
  Code2,
  Layers,
  Brain,
  BarChart3,
  Cloud,
];

function Skills() {
  const technicalSkills = skills.filter(
    (s) => s.group !== "Spoken Languages"
  );

  const languages = skills.find(
    (s) => s.group === "Spoken Languages"
  );

  return (
    <Page index="04" title="Skills & Expertise">
      <div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {technicalSkills.map((s, index) => {
            const Icon = icons[index] || Layers;

            return (
              <div
                key={s.group}
                className="border border-border bg-card/50 p-6
                transition-colors duration-300
                hover:border-primary"
              >
                <Icon className="mb-4 h-7 w-7 text-primary" />

                <h3 className="mb-4 font-display text-2xl">
                  {s.group}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="border border-border
                      bg-background px-3 py-1.5 text-sm
                      text-muted-foreground
                      transition-colors hover:border-primary
                      hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {languages && (
          <div className="mt-10 border-t border-border pt-6">
            <h3 className="mb-3 text-xs uppercase
              tracking-[0.2em] text-muted-foreground">
              Spoken Languages
            </h3>

            <p>{languages.items.join(" · ")}</p>
          </div>
        )}
      </div>
    </Page>
  );
}