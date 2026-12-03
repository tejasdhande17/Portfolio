import React from "react";
import { Link } from "react-router-dom";
import {
  User,
  CheckCircle2,
  Target,
  Cpu,
  ArrowRight,
  GraduationCap,
  Code2,
  FolderGit2,
  MapPin,
} from "lucide-react";
import {
  PERSONAL_INFO,
  PROFILE_HIGHLIGHTS,
  BRANDING_ATTRIBUTES,
} from "@/data/portfolioData";
import { PageHeader } from "@/components/PageHeader";
import { SpotlightCard, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TechSymbol } from "@/components/TechSymbol";

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-12">
      <PageHeader
        badge="About Me"
        title="Architecting Scalable, Production-Ready Full-Stack Systems"
        description="Software engineer driven by clean architecture, algorithmic rigor, RESTful backend engineering, and modern ReactJS interfaces."
        icon={User}
      />

      {/* Profile Overview + Career Objective Bento */}
      <div className="grid gap-6 lg:grid-cols-12">
        <SpotlightCard className="rounded-2xl lg:col-span-7">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge>Professional Profile</Badge>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {PERSONAL_INFO.location}
              </span>
            </div>
            <CardTitle className="pt-3 text-2xl sm:text-3xl font-bold">
              {PERSONAL_INFO.fullName} — {PERSONAL_INFO.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <ul className="space-y-3">
              {PROFILE_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-transparent bg-muted/25 p-3 text-sm text-muted-foreground leading-relaxed transition-colors hover:border-border/70 hover:text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/skills">
                <Button size="sm" className="rounded-xl">
                  <Code2 className="h-4 w-4" />
                  <span>Explore Skills</span>
                </Button>
              </Link>
              <Link to="/education">
                <Button variant="outline" size="sm" className="rounded-xl">
                  <GraduationCap className="h-4 w-4" />
                  <span>Academic Timeline</span>
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="secondary" size="sm" className="rounded-xl">
                  <FolderGit2 className="h-4 w-4" />
                  <span>View Projects</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </SpotlightCard>

        <div className="space-y-6 lg:col-span-5">
          <SpotlightCard className="rounded-2xl">
            <CardHeader>
              <div className="flex items-center gap-2.5 text-primary">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15">
                  <Target className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl">Career Objective</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                Seeking a challenging <strong className="text-foreground">Java Full Stack Developer</strong> role where I can leverage my expertise in Java 21, Spring Boot, Hibernate, ReactJS, and MySQL to engineer high-availability, user-centric software solutions.
              </p>
              <p>
                I thrive on transforming real-world operational bottlenecks—such as recruitment orchestration and financial ledger automation—into modular, well-tested architectures validated through JUnit, Mockito, Postman, and Swagger, while exploring AI/RAG integration via Spring AI.
              </p>
            </CardContent>
          </SpotlightCard>

          <SpotlightCard className="rounded-2xl">
            <CardHeader>
              <div className="flex items-center gap-2.5 text-sky-400">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15">
                  <Cpu className="h-5 w-5" />
                </div>
                <CardTitle className="text-xl">Primary Engineering Stack</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Java / Java 21", key: "java" },
                  { name: "Spring Boot", key: "springboot" },
                  { name: "ReactJS", key: "react" },
                  { name: "MySQL", key: "mysql" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="group flex items-center gap-2.5 rounded-xl border border-border bg-muted/35 p-3 transition-all hover:border-primary/45 hover:bg-primary/5"
                  >
                    <TechSymbol symbolKey={item.key} size={22} />
                    <span className="text-xs font-semibold">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </SpotlightCard>
        </div>
      </div>

      {/* Personal Branding Attributes */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Developer Snapshot</h2>
          <Link
            to="/resume"
            className="group inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            <span>Download Resume</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BRANDING_ATTRIBUTES.map((attr) => (
            <SpotlightCard key={attr.label} className="rounded-2xl p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-primary/90">
                {attr.label}
              </p>
              <p className="mt-2 font-display text-lg font-bold text-foreground">
                {attr.value}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
};
