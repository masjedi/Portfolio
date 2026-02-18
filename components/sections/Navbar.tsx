"use client";

import { useEffect, useState } from "react";

const sections = [
  "hero",
  "about",
  "workflow",
  "stack",
  "experience",
  "contact",
];

export default function Navbar() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(id);
          }
        },
        {
          root: null,
          rootMargin: "-40% 0px -50% 0px",
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-dark-900/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="font-bold text-cyan-400">&lt;Aqtash /&gt;</div>

        <div className="hidden md:flex space-x-8">
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`transition-colors ${
                active === id
                  ? "text-cyan-400 font-semibold"
                  : "text-gray-400 hover:text-cyan-400"
              }`}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
