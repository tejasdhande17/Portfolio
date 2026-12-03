import React, { useState } from "react";
import { Code2, Search, Sparkles } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { PageHeader } from "@/components/PageHeader";
import { SpotlightCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TechSymbol } from "@/components/TechSymbol";
import { cn } from "@/lib/utils";

export const SkillsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCategories = SKILL_CATEGORIES.filter((cat) =>
    selectedCategory === "all" ? true : cat.id === selectedCategory
  )
    .map((cat) => ({
      ...cat,
      skills: cat.skills.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.skills.length > 0);

  return (
    <div className="space-y-10">
      <PageHeader
        badge="Technical Expertise"
        title="Languages, Frameworks, Testing & Tools"
        description="Interactive overview of my Java Full Stack stack, databases, SDLC/STLC & API testing tools, and emerging AI/RAG technologies—each paired with its technology symbol."
        icon={Code2}
      />

      {/* Filter Tabs + Search */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card/75 p-4 shadow-sm backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
              selectedCategory === "all"
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "bg-muted/60 text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
                selectedCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-muted/60 text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter skills (e.g. Spring, Postman)..."
            className="h-10 w-full rounded-xl border border-input bg-background/80 pl-10 pr-3 text-sm outline-none transition-colors focus:border-primary"
          />
        </div>
      </div>

      {/* Skill Categories */}
      {filteredCategories.length === 0 ? (
        <SpotlightCard className="rounded-2xl p-10 text-center">
          <p className="text-sm text-muted-foreground">
            No skills matched &quot;{searchQuery}&quot;. Try clearing the search filter.
          </p>
        </SpotlightCard>
      ) : (
        <div className="space-y-12">
          {filteredCategories.map((category) => (
            <section key={category.id} className="space-y-5">
              <div className="flex flex-col gap-1 border-b border-border/60 pb-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-extrabold sm:text-2xl">
                    {category.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">{category.subtitle}</p>
                </div>
                <Badge variant="outline" className="w-fit font-mono">
                  {category.skills.length} skills
                </Badge>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill) => (
                  <SpotlightCard key={skill.name} className="group rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={cn(
                            "flex h-12 w-12 items-center justify-center rounded-xl border border-border/80 bg-gradient-to-br shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3",
                            category.accent
                          )}
                        >
                          <TechSymbol symbolKey={skill.symbolKey} size={25} />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors">
                            {skill.name}
                          </h3>
                          <span className="text-xs font-medium text-muted-foreground">{skill.level}</span>
                        </div>
                      </div>

                      {skill.isCore ? (
                        <Badge className="shrink-0 text-[10px]">Core</Badge>
                      ) : (
                        <Badge variant="secondary" className="shrink-0 text-[10px]">
                          <Sparkles className="h-2.5 w-2.5" />
                          <span>Plus</span>
                        </Badge>
                      )}
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                      {skill.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
