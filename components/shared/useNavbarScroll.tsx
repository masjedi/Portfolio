"use client";

import { useEffect, useRef } from "react";

export function useNavbarScroll() {
  const appRef = useRef<HTMLDivElement | null>(null);
  const navbarRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const app = appRef.current;
    const nav = navbarRef.current;
    if (!app || !nav) return;

    const onScroll = () => {
      if (app.scrollTop > 50) {
        nav.classList.add("glass-card", "shadow-lg");
        (nav as HTMLElement).style.borderBottom =
          "1px solid rgba(6, 182, 212, 0.1)";
      } else {
        nav.classList.remove("glass-card", "shadow-lg");
        (nav as HTMLElement).style.borderBottom = "none";
      }
    };

    app.addEventListener("scroll", onScroll);
    onScroll();
    return () => app.removeEventListener("scroll", onScroll);
  }, []);

  return { appRef, navbarRef };
}
