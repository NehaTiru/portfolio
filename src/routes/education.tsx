import { createFileRoute } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { Page } from "@/components/portfolio/Section";
import { certifications, education } from "@/content/portfolio";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/education")({
  head: () =>
    pageHead(
      "/education",
      "Education & Certifications — Neha Tirunagiri",
      "Academic background and professional certifications of Neha Tirunagiri.",
    ),
  component: Education,
});

function Education() {
  return (
    <Page index="05" title="Education & Certifications">
      <div className="space-y-6">
        <h2 className="font-display text-3xl font-medium">
          Education
        </h2>

        {education.map((e) => (
          <article
            key={e.degree}
            className="rounded-xl border border-border
            bg-card/70 p-6 sm:p-8
            transition-colors duration-300
            hover:border-primary/50"
          >
            {/* University header */}
            <div className="flex flex-wrap items-center gap-4">
              {e.logo && (
                <img
                  src={e.logo}
                  alt={`${e.school} logo`}
                  className="h-16 w-16 rounded-xl
                  bg-white object-contain p-2"
                />
              )}

              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-semibold">
                  {e.school}
                </h3>

                <p className="mt-1 text-sm
                text-muted-foreground">
                  {e.location}
                </p>
              </div>

              {e.status && (
                <span className="rounded-full
                bg-emerald-500/10 px-3 py-1
                text-xs font-medium text-emerald-400">
                  {e.status}
                </span>
              )}
            </div>

            {/* Degree details */}
            <div className="mt-6 border-t
            border-border pt-6">
              <h4 className="text-lg font-medium">
                {e.degree}
              </h4>

              <p className="mt-3 text-sm text-primary">
                {e.period}
              </p>

              {e.detail && (
                <p className="mt-4 text-muted-foreground">
                  {e.detail}
                </p>
              )}

              {/* GPA and academic recognition */}
              {(e.gpa || e.honors) && (
                <div className="mt-6 grid
                grid-cols-1 gap-5 sm:grid-cols-2">
                  {e.gpa && (
                    <div>
                      <p className="text-2xl font-semibold">
                        {e.gpa}
                      </p>
                      <p className="mt-2 text-sm
                      text-muted-foreground">
                        Cumulative GPA
                      </p>
                    </div>
                  )}

                  {e.honors && (
                    <div>
                      <p className="text-2xl font-semibold">
                        {e.honors}
                      </p>
                      <p className="mt-2 text-sm
                      text-muted-foreground">
                        Academic recognition
                      </p>
                    </div>
                  )}
                </div>
              )}

              {e.notes.length > 0 && (
                <ul className="mt-6 space-y-2">
                  {e.notes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-3
                      text-sm text-muted-foreground"
                    >
                      <span className="text-primary">•</span>
                      {note}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}

        {/* Certifications */}
        <section className="pt-8">
          <h2 className="mb-6 font-display
          text-3xl font-medium">
            Certifications
          </h2>

          <div className="grid grid-cols-1
          gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <article
                key={c.name}
                className="rounded-lg border border-border
                p-5 transition-colors duration-300
                hover:border-primary hover:bg-card/40"
              >
                <Award className="mb-4 h-6 w-6 text-primary" />

                <h3 className="font-medium leading-relaxed">
                  {c.name}
                </h3>

                <p className="mt-3 text-sm
                text-muted-foreground">
                  {c.provider}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </Page>
  );
}