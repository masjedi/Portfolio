"use client";

import { useEffect } from "react";

export default function Hero() {
  useEffect(() => {
    const buttons = Array.from(
      document.querySelectorAll<HTMLElement>(".magnetic-btn")
    );

    const onMove = (btn: HTMLElement) => (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    };

    const cleanups: Array<() => void> = [];

    buttons.forEach((btn) => {
      const move = onMove(btn);
      const leave = () => (btn.style.transform = "translate(0, 0)");
      btn.addEventListener("mousemove", move);
      btn.addEventListener("mouseleave", leave);
      cleanups.push(() => {
        btn.removeEventListener("mousemove", move);
        btn.removeEventListener("mouseleave", leave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center gradient-bg overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 opacity-20 font-mono text-xs sm:text-sm text-cyan-400 animate-float"
          style={{ animationDelay: "0s" }}
        >
          const developer = new FullStack();
        </div>
        <div
          className="absolute top-40 right-20 opacity-20 font-mono text-xs sm:text-sm text-cyan-400 animate-float"
          style={{ animationDelay: "1s" }}
        >
          await buildAmazingThings();
        </div>
        <div
          className="absolute bottom-40 left-20 opacity-20 font-mono text-xs sm:text-sm text-cyan-400 animate-float"
          style={{ animationDelay: "2s" }}
        >
          git push origin main
        </div>
        <div
          className="absolute bottom-20 right-10 opacity-20 font-mono text-xs sm:text-sm text-cyan-400 animate-float"
          style={{ animationDelay: "0.5s" }}
        >
          npm run deploy
        </div>
        <div
          className="absolute top-1/3 left-1/4 opacity-15 font-mono text-xs text-cyan-400 animate-float hidden sm:block"
          style={{ animationDelay: "1.5s" }}
        >
          &lt;Component /&gt;
        </div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div
          className="mb-8 animate-slide-down"
          style={{ animationDelay: "0.2s", opacity: 0 as any }}
        >
          <div className="inline-flex items-center space-x-3 glass-card px-6 py-3 rounded-full">
            <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
            <span className="font-mono text-sm text-gray-400">
              Available for opportunities
            </span>
          </div>
        </div>

        <h1
          className="text-4xl sm:text-6xl lg:text-8xl font-black mb-6 animate-slide-up"
          style={{ animationDelay: "0.4s", opacity: 0 as any }}
        >
          <span className="text-gray-100">I'm </span>
          <span className="gradient-text">Masjedi</span>
          <br className="sm:hidden" />
          <span className="gradient-text"> Aqtash</span>
        </h1>

        <div
          className="mb-8 animate-fade-in"
          style={{ animationDelay: "0.8s", opacity: 0 as any }}
        >
          <p
            id="hero-tagline"
            className="text-xl sm:text-2xl lg:text-3xl text-gray-400 font-light"
          >
            <span className="text-cyan-400 font-mono">&gt;</span> Full Stack
            Developer
            <span className="inline-block w-0.5 h-6 sm:h-8 bg-cyan-400 ml-1 animate-blink align-middle" />
          </p>
          <p className="text-base sm:text-lg text-gray-500 mt-4 max-w-2xl mx-auto">
            Crafting enterprise-level solutions from Kabul, Afghanistan.
            <br className="hidden sm:block" />
            Specializing in Laravel, .NET Core, Next.js, React & Vue.js
          </p>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
          style={{ animationDelay: "1s", opacity: 0 as any }}
        >
          <a
            href="#stack"
            className="magnetic-btn group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl font-semibold text-dark-900 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/30 hover:scale-105"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <span>View My Stack</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </a>

          <a
            href="#contact"
            className="magnetic-btn px-8 py-4 glass-card rounded-xl font-semibold text-gray-300 hover:text-cyan-400 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </a>
        </div>

        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
          style={{ animationDelay: "1.5s" }}
        >
          <a
            href="#about"
            className="flex flex-col items-center text-gray-500 hover:text-cyan-400 transition-colors"
          >
            <span className="text-xs mb-2 font-mono">scroll</span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>

      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
    </section>
  );
}
