import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Phone,
  Sparkles,
  GraduationCap,
  Code2,
  FolderGit2,
  BookOpen,
  User,
  FileText,
  ExternalLink,
  CheckCircle2,
  Layers,
  Globe,
  Zap,
} from "lucide-react";
import { PERSONAL_INFO, PROJECTS_LIST } from "@/data/portfolioData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TechSymbol } from "@/components/TechSymbol";
import { DocumentActionButton } from "@/components/DocumentModal";

const HERO_STACK = [
  { name: "Java", symbolKey: "java" },
  { name: "Spring Boot", symbolKey: "springboot" },
  { name: "ReactJS", symbolKey: "react" },
  { name: "MySQL", symbolKey: "mysql" },
  { name: "C++", symbolKey: "cpp" },
  { name: "JavaScript", symbolKey: "javascript" },
  { name: "Postman", symbolKey: "postman" },
  { name: "Swagger", symbolKey: "swagger" },
];

const QUICK_PAGES = [
  {
    to: "/about",
    title: "About Me",
    description: "Career objective, full-stack approach, and engineering mindset.",
    icon: User,
    accent: "text-sky-400 bg-sky-500/15 border-sky-500/30",
    span: "lg:col-span-1",
  },
  {
    to: "/education",
    title: "Education",
    description: "PG-DAC (IACSD), B.E. (8.43 CGPA), Diploma (88.11%) & SSC.",
    icon: GraduationCap,
    accent: "text-amber-400 bg-amber-500/15 border-amber-500/30",
    span: "lg:col-span-1",
  },
  {
    to: "/skills",
    title: "Technical Skills",
    description: "Java, Spring Boot, ReactJS, MySQL, SDLC/STLC, Postman & Swagger.",
    icon: Code2,
    accent: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
    span: "lg:col-span-1",
  },
  {
    to: "/projects",
    title: "Projects",
    description: "HireFlow & SmartKhata full-stack apps with live deployments & GitHub repos.",
    icon: FolderGit2,
    accent: "text-indigo-400 bg-indigo-500/15 border-indigo-500/30",
    span: "lg:col-span-1",
  },
  {
    to: "/publication",
    title: "Publication",
    description: "Deep Learning research paper published in April 2025.",
    icon: BookOpen,
    accent: "text-fuchsia-400 bg-fuchsia-500/15 border-fuchsia-500/30",
    span: "lg:col-span-1",
  },
  {
    to: "/contact",
    title: "Contact & Resume",
    description: "Reach out directly or view and download my CV.",
    icon: Mail,
    accent: "text-cyan-400 bg-cyan-500/15 border-cyan-500/30",
    span: "lg:col-span-1",
  },
];

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative pt-2 sm:pt-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Java Full Stack Developer Roles</span>
              <Sparkles className="h-3.5 w-3.5" />
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl leading-[1.05]">
                {PERSONAL_INFO.fullName}
              </h1>
              <h2 className="animate-gradient-text bg-gradient-to-r from-primary via-cyan-400 to-emerald-400 bg-clip-text font-display text-2xl font-bold text-transparent sm:text-3xl lg:text-4xl">
                {PERSONAL_INFO.title}
              </h2>
            </div>

            <p className="max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
              Building scalable backend architectures and responsive web experiences with{" "}
              <span className="font-semibold text-foreground">Java, Spring Boot, ReactJS, REST APIs</span>, and{" "}
              <span className="font-semibold text-foreground">MySQL</span>. Grounded in OOP, DSA, and structured API testing.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link to="/projects">
                <Button size="lg" className="rounded-xl bg-gradient-to-r from-primary via-sky-500 to-indigo-500 text-white shadow-lg shadow-primary/25">
                  <FolderGit2 className="h-4 w-4" />
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              <DocumentActionButton
                fileName={PERSONAL_INFO.resumeFile}
                label="Download Resume"
                mode="download"
                variant="outline"
                size="lg"
                className="rounded-xl"
              />

              <Link to="/contact">
                <Button variant="secondary" size="lg" className="rounded-xl">
                  <Mail className="h-4 w-4" />
                  <span>Contact Me</span>
                </Button>
              </Link>
            </div>

            {/* Contact & Profile Symbols Bar */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-xs font-semibold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-md"
              >
                <TechSymbol symbolKey="github" size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-xs font-semibold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-md"
              >
                <TechSymbol symbolKey="linkedin" size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-xs font-semibold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-md"
              >
                <TechSymbol symbolKey="leetcode" size={16} />
                <span>LeetCode</span>
              </a>
              <a
                href={PERSONAL_INFO.emailHref}
                className="group inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-xs font-semibold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-md"
              >
                <Mail className="h-4 w-4 text-primary transition-transform group-hover:scale-110" />
                <span>Email</span>
              </a>
              <a
                href={PERSONAL_INFO.phoneHref}
                className="group inline-flex items-center gap-2 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-xs font-semibold backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-400 hover:shadow-md"
              >
                <Phone className="h-4 w-4 text-emerald-400 transition-transform group-hover:scale-110" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Hero Bento Card */}
          <div className="lg:col-span-5">
            <SpotlightCard className="rounded-2xl border-border/80 p-6 sm:p-7">
              <div className="space-y-6">
                {/* Profile Header */}
                <div className="flex items-center gap-4">
                  <div className="group relative h-24 w-24 shrink-0 rounded-2xl bg-gradient-to-br from-primary via-sky-500 to-emerald-400 p-[2.5px] shadow-lg shadow-primary/25 animate-float-slow">
                    <div className="h-full w-full overflow-hidden rounded-[14px] bg-card">
                      <img
                        src="/images/profile.jpg"
                        alt={PERSONAL_INFO.fullName}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span
                      className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-emerald-500 shadow-sm"
                      title="Open to Work"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-xl font-bold">{PERSONAL_INFO.fullName}</h3>
                      <Zap className="h-4 w-4 text-amber-400" />
                    </div>
                    <p className="text-sm font-semibold text-primary">{PERSONAL_INFO.title}</p>
                    <p className="text-xs text-muted-foreground">B.E. CSE (8.43 CGPA) • PG-DAC (IACSD)</p>
                  </div>
                </div>

                {/* Terminal Code Card */}
                <div className="rounded-xl border border-border/80 bg-background/90 p-4 font-mono text-xs leading-relaxed shadow-inner">
                  <div className="mb-3 flex items-center justify-between border-b border-border/60 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500/85" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/85" />
                    </div>
                    <span className="text-[11px] text-muted-foreground">DeveloperProfile.java</span>
                  </div>
                  <p>
                    <span className="text-fuchsia-400">record</span>{" "}
                    <span className="text-sky-400">Developer</span>(
                  </p>
                  <p className="pl-4">
                    <span className="text-muted-foreground">role:</span>{" "}
                    <span className="text-emerald-400">&quot;Java Full Stack&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-muted-foreground">backend:</span>{" "}
                    <span className="text-emerald-400">&quot;Spring Boot &amp; REST&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-muted-foreground">frontend:</span>{" "}
                    <span className="text-emerald-400">&quot;ReactJS &amp; Modern UI&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-muted-foreground">testing:</span>{" "}
                    <span className="text-emerald-400">&quot;Postman, Swagger &amp; JUnit&quot;</span>
                  </p>
                  <p>);</p>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl border border-border/70 bg-muted/35 p-3 transition-all hover:border-primary/50 hover:bg-primary/5">
                    <p className="font-display text-xl font-extrabold text-foreground">8.43</p>
                    <p className="text-[11px] font-medium text-muted-foreground">B.E. CGPA</p>
                  </div>
                  <div className="rounded-xl border border-border/70 bg-muted/35 p-3 transition-all hover:border-primary/50 hover:bg-primary/5">
                    <p className="font-display text-xl font-extrabold text-foreground">2+</p>
                    <p className="text-[11px] font-medium text-muted-foreground">Live Apps</p>
                  </div>
                  <div className="rounded-xl border border-border/70 bg-muted/35 p-3 transition-all hover:border-primary/50 hover:bg-primary/5">
                    <p className="font-display text-xl font-extrabold text-foreground">1</p>
                    <p className="text-[11px] font-medium text-muted-foreground">Publication</p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Core Technology Symbols Strip */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            <h2 className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Core Technologies &amp; Language Stack
            </h2>
          </div>
          <Link
            to="/skills"
            className="group inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            <span>Explore Full Stack</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {HERO_STACK.map((tech) => (
            <Link key={tech.name} to="/skills">
              <SpotlightCard className="group flex flex-col items-center justify-center gap-2.5 rounded-2xl p-4 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/60 bg-background/70 transition-transform duration-300 group-hover:scale-110">
                  <TechSymbol symbolKey={tech.symbolKey} size={26} />
                </div>
                <span className="text-xs font-semibold text-foreground">{tech.name}</span>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </section>

      {/* Bento Navigation Hub */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <Badge variant="outline" className="mb-2">Portfolio Directory</Badge>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Explore Every Section
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Click any card below to open its dedicated interactive page.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_PAGES.map(({ to, title, description, icon: Icon, accent, span }) => (
            <Link key={to} to={to} className={`group block ${span}`}>
              <SpotlightCard className="h-full rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accent} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-background/60 text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:text-primary">
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
                <div className="mt-5 space-y-1.5">
                  <h3 className="font-display text-lg font-bold group-hover:text-primary transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </div>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <Badge className="mb-2">Featured Full Stack Work</Badge>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Production Web Applications
            </h2>
          </div>
          <Link to="/projects">
            <Button variant="outline" size="sm" className="rounded-xl">
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS_LIST.map((project) => (
            <SpotlightCard key={project.id} className="group flex flex-col justify-between overflow-hidden rounded-2xl">
              <div className={`h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />
              <CardHeader>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <Badge variant="secondary">{project.category}</Badge>
                  <Badge variant="success">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Live</span>
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-sm font-medium text-foreground/85">
                  {project.tagline}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium"
                    >
                      <TechSymbol symbolKey={tech.symbolKey} size={14} />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>

                <ul className="space-y-1.5 pt-1 text-xs text-muted-foreground">
                  {project.features.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <Button size="sm" className="rounded-xl">
                      <Globe className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </a>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      <Button variant="outline" size="sm" className="rounded-xl">
                        <TechSymbol symbolKey="github" size={14} />
                        <span>GitHub</span>
                      </Button>
                    </a>
                  )}
                  <Link to="/projects">
                    <Button variant="ghost" size="sm" className="rounded-xl">
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section>
        <SpotlightCard className="rounded-2xl border-primary/30 bg-gradient-to-r from-primary/10 via-card/90 to-cyan-500/10 p-6 sm:p-9">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2">
              <Badge variant="success">Resume &amp; Publication</Badge>
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Looking for Resume &amp; Research Details?
              </h2>
              <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
                Access Tejas Dhande&apos;s CV, verified achievements, and International Conference publication record.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/resume">
                <Button size="lg" className="rounded-xl">
                  <FileText className="h-4 w-4" />
                  <span>Open Resume Page</span>
                </Button>
              </Link>
              <Link to="/publication">
                <Button variant="outline" size="lg" className="rounded-xl">
                  <BookOpen className="h-4 w-4" />
                  <span>View Publication</span>
                </Button>
              </Link>
            </div>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
};
