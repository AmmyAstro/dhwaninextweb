'use client';
import { useEffect } from "react";

/**
 * Adds `.in-view` class to elements when they intersect the viewport.
 * @param {string} selector 
 * @param {number} threshold 
 */
const useScrollZoom = (selector, threshold = 0.4) => {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [selector, threshold]);
};

export default useScrollZoom;
