import React from "react";
import { GraduationCap, Calendar, Award, MapPin, Building2, CheckCircle2 } from "lucide-react";
import { EDUCATION_LIST } from "@/data/portfolioData";
import { PageHeader } from "@/components/PageHeader";
import { SpotlightCard, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const EducationPage: React.FC = () => {
  return (
    <div className="space-y-12">
      <PageHeader
        badge="Academic Journey"
        title="Education"
        description="My academic qualifications across Advanced Computing (PG-DAC), Computer Engineering, Diploma, and Secondary Education."
        icon={GraduationCap}
      />

      {/* Timeline */}
      <div className="relative space-y-6 before:absolute before:left-5 before:top-4 before:hidden before:h-[calc(100%-2rem)] before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-cyan-500/60 before:to-transparent md:before:block">
        {EDUCATION_LIST.map((edu, index) => (
          <div key={edu.id} className="relative md:pl-14">
            {/* Timeline dot */}
            <div className="absolute left-2.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-background shadow-md shadow-primary/30 md:flex">
              <span className="h-2 w-2 rounded-full bg-primary" />
            </div>

            <SpotlightCard className="rounded-2xl p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 border-b border-border/60 pb-5 lg:flex-row lg:items-start">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{edu.badge}</Badge>
                    <Badge variant="outline" className="font-mono">
                      <Calendar className="h-3 w-3 text-primary" />
                      <span>{edu.year}</span>
                    </Badge>
                    {index === 0 && (
                      <Badge variant="success">Latest Qualification</Badge>
                    )}
                  </div>

                  <h2 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
                    {edu.degree}
                  </h2>

                  <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2 font-medium text-foreground/90">
                      <Building2 className="h-4 w-4 shrink-0 text-primary" />
                      {edu.institution}
                    </span>
                    {edu.university && (
                      <span className="pl-6 text-xs text-muted-foreground">
                        University: {edu.university}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {/* Score Box */}
                <div className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-primary/35 bg-gradient-to-br from-primary/15 to-cyan-500/10 px-5 py-3.5 shadow-sm">
                  <Award className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {edu.scoreLabel}
                    </p>
                    <p className="font-display text-2xl font-extrabold text-foreground">
                      {edu.scoreValue}
                    </p>
                  </div>
                </div>
              </div>

              <CardContent className="px-0 pt-5 pb-0">
                <ul className="grid gap-2.5 sm:grid-cols-1">
                  {edu.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-xl bg-muted/25 px-3.5 py-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </div>
  );
};
