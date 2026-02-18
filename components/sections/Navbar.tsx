"use client";

import { useEffect, useState } from "react";

const ITEMS = [
  { id: "about", label: "About" },
  { id: "workflow", label: "Workflow" },
  { id: "stack", label: "Tech Stack" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState<string>("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...ITEMS.map((i) => i.id)];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { root: null, rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-card shadow-lg" : ""
      }`}
      style={
        scrolled
          ? { borderBottom: "1px solid rgba(6, 182, 212, 0.1)" }
          : undefined
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#hero" className="flex items-center space-x-2 group">
            <div className="relative">
              <div className="text-xl sm:text-2xl font-mono font-bold">
                <span className="text-gray-500">&lt;</span>
                <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  Aqtash
                </span>
                <span className="text-gray-500">&nbsp;/&gt;</span>
              </div>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-cyan-600 group-hover:w-full transition-all duration-300" />
            </div>
          </a>

          <div className="hidden md:flex items-center space-x-1">
            {ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link px-4 py-2 text-sm transition-colors relative group ${
                    isActive
                      ? "text-cyan-400"
                      : "text-gray-400 hover:text-cyan-400"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-cyan-400 transition-all duration-300 ${
                      isActive ? "w-3/4" : "w-0 group-hover:w-3/4"
                    }`}
                  />
                </a>
              );
            })}

            <a
              href="#contact"
              className="ml-4 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-dark-900 font-semibold text-sm rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30"
            >
              Contact
            </a>
          </div>

          {/* If you have mobile menu, keep it here (or ask and I’ll paste yours) */}
        </div>
      </div>
    </nav>
  );
}
