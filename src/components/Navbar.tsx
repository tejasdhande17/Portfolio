import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Home,
  User,
  GraduationCap,
  Code2,
  FolderGit2,
  BookOpen,
  FileText,
  Mail,
  Menu,
  X,
  Sun,
  Moon,
  Terminal,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Button } from "@/components/ui/button";

export const NAV_ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: User },
  { to: "/education", label: "Education", icon: GraduationCap },
  { to: "/skills", label: "Skills", icon: Code2 },
  { to: "/projects", label: "Projects", icon: FolderGit2 },
  { to: "/publication", label: "Publication", icon: BookOpen },
  { to: "/resume", label: "Resume", icon: FileText },
  { to: "/contact", label: "Contact", icon: Mail },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      setIsDark(false);
    } else {
      html.classList.add("dark");
      setIsDark(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-border/70 bg-background/75 px-4 shadow-lg shadow-black/10 backdrop-blur-2xl">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2 transition-colors"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-sky-500 to-emerald-400 text-white shadow-md shadow-primary/25 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Terminal className="h-4.5 w-4.5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-tight text-foreground sm:text-base">
              {PERSONAL_INFO.fullName}
            </span>
            <span className="text-[11px] font-medium text-primary leading-none">
              Java Full Stack Dev
            </span>
          </div>
        </Link>

        {/* Desktop Glass Pill Navigation */}
        <nav
          className="hidden items-center gap-1 rounded-xl border border-border/60 bg-muted/40 p-1 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                cn(
                  "group relative flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 xl:px-3 xl:text-sm",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/25"
                    : "text-muted-foreground hover:bg-card/80 hover:text-foreground"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110",
                      isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary"
                    )}
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-9 w-9 rounded-xl"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600 transition-transform duration-300 hover:-rotate-12" />
            )}
          </Button>

          <Link to="/contact" className="hidden sm:block">
            <Button
              size="sm"
              className="rounded-xl bg-gradient-to-r from-primary via-sky-500 to-indigo-500 text-white shadow-md shadow-primary/25 hover:opacity-95"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Hire Me</span>
            </Button>
          </Link>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="h-9 w-9 rounded-xl lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-border/80 bg-background/95 p-3 shadow-xl backdrop-blur-2xl lg:hidden animate-page-enter">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all",
                    isActive
                      ? "border-primary/50 bg-primary text-primary-foreground shadow-sm"
                      : "border-border/60 bg-card/60 text-muted-foreground hover:bg-accent hover:text-foreground"
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
