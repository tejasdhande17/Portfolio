import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { NAV_ITEMS } from "@/components/Navbar";
import { TechSymbol } from "@/components/TechSymbol";

export const Footer: React.FC = () => {
  return (
    <footer className="relative mt-24 border-t border-border/70 bg-card/45 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-sky-500 to-emerald-400 text-white shadow-md shadow-primary/20">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold">{PERSONAL_INFO.fullName}</p>
                <p className="text-xs font-medium text-primary">{PERSONAL_INFO.title}</p>
              </div>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              Building scalable Java &amp; Spring Boot backends, responsive ReactJS interfaces, and well-tested RESTful systems.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                title="GitHub"
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/80 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-md hover:shadow-primary/15"
              >
                <TechSymbol symbolKey="github" size={18} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                title="LinkedIn"
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/80 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-md hover:shadow-primary/15"
              >
                <TechSymbol symbolKey="linkedin" size={18} />
              </a>
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noreferrer"
                title="LeetCode"
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/80 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-md hover:shadow-primary/15"
              >
                <TechSymbol symbolKey="leetcode" size={18} />
              </a>
            </div>
          </div>

          {/* Page Navigation */}
          <div className="md:col-span-3">
            <h3 className="mb-4 font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Explore Pages
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Icon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="mb-4 font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Direct Contact
            </h3>
            <a
              href={PERSONAL_INFO.emailHref}
              className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-2.5 text-sm text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary transition-transform group-hover:scale-105">
                <Mail className="h-4 w-4" />
              </span>
              <span className="truncate font-medium">{PERSONAL_INFO.email}</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>

            <a
              href={PERSONAL_INFO.phoneHref}
              className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-2.5 text-sm text-muted-foreground transition-all hover:border-emerald-500/40 hover:text-emerald-400"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 transition-transform group-hover:scale-105">
                <Phone className="h-4 w-4" />
              </span>
              <span className="font-medium">{PERSONAL_INFO.phone}</span>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 p-2.5 text-sm text-muted-foreground">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                <MapPin className="h-4 w-4" />
              </span>
              <span className="font-medium">{PERSONAL_INFO.shortLocation}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.</p>
          <p className="font-mono text-primary/90">Full Stack Software Developer</p>
        </div>
      </div>
    </footer>
  );
};
