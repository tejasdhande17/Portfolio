import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      {/* Background subtle dot-grid + ambient aurora orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern opacity-[0.26]" />
      <div className="pointer-events-none fixed -top-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-primary/12 blur-[120px]" />
      <div className="pointer-events-none fixed top-1/3 -right-32 -z-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div key={pathname} className="animate-page-enter">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};
