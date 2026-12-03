import React from "react";
import { LucideIcon, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  badge,
  title,
  description,
  icon: Icon,
}) => {
  return (
    <div className="relative mb-10 overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-6 backdrop-blur-xl sm:p-8">
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 left-1/3 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative space-y-4">
        <Link
          to="/"
          className="group inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </Link>

        <div className="flex flex-col gap-3">
          <div>
            <Badge className="px-3 py-1 text-xs">
              <Icon className="h-3.5 w-3.5" />
              <span>{badge}</span>
            </Badge>
          </div>
          <h1 className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text font-display text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
