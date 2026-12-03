import React from "react";
import { FileText, Trophy, CheckCircle2, ExternalLink, Eye } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { PageHeader } from "@/components/PageHeader";
import { SpotlightCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DocumentActionButton } from "@/components/DocumentModal";
import { TechSymbol } from "@/components/TechSymbol";
import { Button } from "@/components/ui/button";

const VERIFIED_ACHIEVEMENTS = [
  {
    title: "International Conference Research Co-Author",
    detail: "Co-authored 'Cervical Spine Fracture Detection Using Deep Learning' (April 2025, ICEM Pune).",
  },
  {
    title: "Strong Academic Track Record",
    detail: "8.43 CGPA in B.E. Computer Engineering (SPPU) & 88.11% in Diploma in Computer Engineering.",
  },
  {
    title: "PG-DAC Graduate (IACSD, Pune)",
    detail: "Completed Post Graduate Diploma in Advanced Computing (70%) specializing in Java Full Stack.",
  },
  {
    title: "Consistent DSA & Coding Practice",
    detail: "Active problem-solving in Java and C++ on LeetCode and GitHub.",
  },
];

export const ResumePage: React.FC = () => {
  const resumeUrl = `/assets/${PERSONAL_INFO.resumeFile}`;

  return (
    <div className="space-y-12">
      <PageHeader
        badge="Resume & Achievements"
        title="Resume & Verified Achievements"
        description="View or download my Curriculum Vitae along with academic and coding achievements."
        icon={FileText}
      />

      {/* Primary Resume Highlight */}
      <SpotlightCard className="overflow-hidden rounded-2xl border-primary/35 bg-gradient-to-r from-primary/10 via-card/90 to-sky-500/10">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
          <div className="space-y-2.5">
            <Badge>Curriculum Vitae</Badge>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              {PERSONAL_INFO.fullName} — Resume
            </h2>
            <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
              Complete overview of my Java Full Stack skills (Java, Spring Boot, ReactJS, MySQL), projects (SmartKhata &amp; HireFlow), education, and research publication.
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              File: <span className="rounded bg-background/80 px-2 py-0.5 text-foreground">{PERSONAL_INFO.resumeFile}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <DocumentActionButton
              fileName={PERSONAL_INFO.resumeFile}
              label="View Resume"
              mode="view"
              variant="outline"
              size="lg"
              className="rounded-xl"
            />
            <DocumentActionButton
              fileName={PERSONAL_INFO.resumeFile}
              label="Download Resume PDF"
              mode="download"
              variant="default"
              size="lg"
              className="rounded-xl"
            />
          </div>
        </div>
      </SpotlightCard>

      {/* Embedded Live PDF Preview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Eye className="h-5 w-5" />
            </div>
            <h2 className="font-display text-2xl font-bold">Resume Preview</h2>
          </div>
          <DocumentActionButton
            fileName={PERSONAL_INFO.resumeFile}
            label="Open Fullscreen"
            mode="view"
            variant="outline"
            size="sm"
            className="rounded-xl"
          />
        </div>

        <SpotlightCard className="overflow-hidden rounded-2xl p-2 sm:p-3">
          <iframe
            src={resumeUrl}
            title="Tejas Dhande Resume PDF"
            className="h-[680px] w-full rounded-xl border border-border/60 bg-white"
          />
        </SpotlightCard>
      </section>

      {/* Verified Achievements */}
      <section className="space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <Trophy className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-bold">Achievements</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {VERIFIED_ACHIEVEMENTS.map((ach) => (
            <SpotlightCard key={ach.title} className="rounded-2xl p-6">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-bold">{ach.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{ach.detail}</p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noreferrer">
            <Button variant="outline" size="sm" className="rounded-xl">
              <TechSymbol symbolKey="leetcode" size={16} />
              <span>View LeetCode Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </a>
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer">
            <Button variant="outline" size="sm" className="rounded-xl">
              <TechSymbol symbolKey="github" size={16} />
              <span>View GitHub Repositories</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};
