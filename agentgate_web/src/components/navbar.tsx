"use client";

import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6 py-5 flex items-center justify-between">
        <a href="#" className="text-foreground font-display text-xl font-bold tracking-tight">
          AgentGate
        </a>
        <a
          href="#waitlist"
          className="text-sm text-muted hover:text-foreground transition-colors"
        >
          Join the Waitlist
        </a>
      </div>
    </nav>
  );
}
