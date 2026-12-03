import React from "react";
import {
  FolderGit2,
  ExternalLink,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  Sparkles,
  Server,
  Globe,
} from "lucide-react";
import { PROJECTS_LIST } from "@/data/portfolioData";
import { PageHeader } from "@/components/PageHeader";
import { SpotlightCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TechSymbol } from "@/components/TechSymbol";

export const ProjectsPage: React.FC = () => {
  return (
    <div className="space-y-12">
      <PageHeader
        badge="Full Stack Showcase"
        title="Projects & Live Deployments"
        description="End-to-end web applications architected with ReactJS, Spring Boot, RESTful APIs, and MySQL—with source code repositories and live demos."
        icon={FolderGit2}
      />

      <div className="grid gap-10">
        {PROJECTS_LIST.map((project, idx) => (
          <SpotlightCard key={project.id} className="group overflow-hidden rounded-2xl border-border/80">
            <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />

            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
              {/* Left Info */}
              <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
                <div className="space-y-4">
                  <CardHeader className="p-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <Badge className="px-3 py-1">
                        <Sparkles className="h-3 w-3" />
                        <span>Project 0{idx + 1}</span>
                      </Badge>
                      <Badge variant="secondary">{project.category}</Badge>
                      <Badge variant="success">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Live Deployed</span>
                      </Badge>
                    </div>
                    <CardTitle className="text-3xl font-extrabold tracking-tight sm:text-4xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-base font-medium text-foreground/85 sm:text-lg">
                      {project.tagline}
                    </CardDescription>
                  </CardHeader>

                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.description}
                  </p>

                  {/* Tech Stack with Language Symbols */}
                  <div className="space-y-2.5 pt-1">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <Layers className="h-3.5 w-3.5 text-primary" />
                      Technology Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <div
                          key={tech.name}
                          className="inline-flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-3.5 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10"
                        >
                          <TechSymbol symbolKey={tech.symbolKey} size={17} />
                          <span>{tech.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <Button size="lg" className="rounded-xl">
                      <Globe className="h-4 w-4" />
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </a>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      <Button variant="outline" size="lg" className="rounded-xl">
                        <TechSymbol symbolKey="github" size={17} />
                        <span>GitHub Repository</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                      </Button>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Contributions Box */}
              <CardContent className="flex flex-col justify-between rounded-2xl border border-border/80 bg-gradient-to-b from-background/90 to-muted/30 p-6 lg:col-span-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3">
                    <div className="flex items-center gap-2">
                      <Server className="h-4 w-4 text-primary" />
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
                        Key Features &amp; Contributions
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {project.role}
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-xl border border-transparent p-2 text-sm text-muted-foreground leading-relaxed transition-colors hover:border-border/60 hover:bg-card/60 hover:text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-border/70 bg-card/70 px-4 py-3 text-xs">
                  <span className="font-medium text-muted-foreground">Stack Flow</span>
                  <span className="font-mono font-semibold text-primary">
                    ReactJS → Spring Boot → MySQL
                  </span>
                </div>
              </CardContent>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};
