import React from "react";
import {
  BookOpen,
  Calendar,
  MapPin,
  Brain,
  CheckCircle2,
  Award,
  Users,
} from "lucide-react";
import { PUBLICATION_DATA } from "@/data/portfolioData";
import { PageHeader } from "@/components/PageHeader";
import { SpotlightCard, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const PublicationPage: React.FC = () => {
  return (
    <div className="space-y-12">
      <PageHeader
        badge="Research Publication"
        title="Deep Learning & Medical Image Analysis"
        description="Peer-reviewed international conference research contribution applying deep neural networks to clinical fracture detection."
        icon={BookOpen}
      />

      <SpotlightCard className="overflow-hidden rounded-2xl">
        <div className="h-1.5 w-full bg-gradient-to-r from-fuchsia-500 via-primary to-cyan-400" />
        <div className="space-y-7 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="success">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Published</span>
            </Badge>
            <Badge>{PUBLICATION_DATA.type}</Badge>
            <Badge variant="outline" className="font-mono">
              <Calendar className="h-3 w-3 text-primary" />
              <span>{PUBLICATION_DATA.date}</span>
            </Badge>
          </div>

          <CardHeader className="p-0 space-y-3">
            <CardTitle className="text-2xl font-extrabold sm:text-3xl lg:text-4xl leading-snug">
              {PUBLICATION_DATA.title}
            </CardTitle>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-background/60 px-3 py-1.5 font-medium text-foreground">
                <Users className="h-4 w-4 text-primary" />
                Role: {PUBLICATION_DATA.role}
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-background/60 px-3 py-1.5">
                <MapPin className="h-4 w-4 text-sky-400" />
                {PUBLICATION_DATA.venue}
              </span>
            </div>
          </CardHeader>

          <CardContent className="p-0 space-y-6">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {PUBLICATION_DATA.summary}
            </p>

            {/* Research Domains */}
            <div className="space-y-2.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <Brain className="h-3.5 w-3.5 text-fuchsia-400" />
                Research Domains
              </p>
              <div className="flex flex-wrap gap-2">
                {PUBLICATION_DATA.domain.map((tag) => (
                  <Badge key={tag} variant="secondary" className="rounded-lg px-3.5 py-1.5 text-xs font-semibold">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Contributions */}
            <div className="rounded-2xl border border-border/80 bg-gradient-to-b from-background/80 to-muted/30 p-6 space-y-4">
              <h3 className="flex items-center gap-2 font-display text-base font-bold">
                <Award className="h-4 w-4 text-amber-400" />
                Key Research Contributions
              </h3>
              <ul className="space-y-3">
                {PUBLICATION_DATA.contributions.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl bg-card/50 p-3 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </div>
      </SpotlightCard>
    </div>
  );
};
