"use client";

import { useEffect } from "react";

export function useScrollAnimations() {
  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target as HTMLElement;
        el.classList.add("section-visible");

        const workflowRoot = el.closest("#workflow");
        if (workflowRoot) {
          const steps = workflowRoot.querySelectorAll(".workflow-step");
          steps.forEach((step, index) => {
            setTimeout(() => step.classList.add("visible"), index * 150);
          });
        }
      });
    }, observerOptions);

    document
      .querySelectorAll(".section-animate")
      .forEach((el) => animateOnScroll.observe(el));

    // one-shot workflow observer (extra)
    const workflowSection = document.getElementById("workflow");
    const workflowObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const steps = document.querySelectorAll(".workflow-step");
          steps.forEach((step, index) =>
            setTimeout(() => step.classList.add("visible"), index * 200)
          );
          workflowObserver.disconnect();
        });
      },
      { threshold: 0.3 }
    );

    if (workflowSection) workflowObserver.observe(workflowSection);

    return () => {
      animateOnScroll.disconnect();
      workflowObserver.disconnect();
    };
  }, []);
}
