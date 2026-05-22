"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Renders an absolutely-positioned radial-gradient "light spot" that
 * smoothly follows the mouse inside the Hero section using GSAP quickTo.
 * Must be placed as a direct child of the <section id="hero"> element so
 * parentElement resolves to the correct scroll target.
 */
export default function HeroLightSpot() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;

    // Walk up to the section so the listener covers the full hero area.
    const section = el.parentElement as HTMLElement;

    // Proxy object GSAP will tween — keeps x/y as percentages (0–100).
    const pct = { x: 50, y: 50 };

    function paint() {
      el!.style.background =
        `radial-gradient(700px circle at ${pct.x}% ${pct.y}%, ` +
        `rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 40%, transparent 70%)`;
    }

    const moveX = gsap.quickTo(pct, "x", {
      duration: 1,
      ease: "power3.out",
      onUpdate: paint,
    });
    const moveY = gsap.quickTo(pct, "y", {
      duration: 1,
      ease: "power3.out",
      onUpdate: paint,
    });

    // Paint the initial center position.
    paint();

    const handleMouseMove = (e: MouseEvent) => {
      const { left, top, width, height } = section.getBoundingClientRect();
      moveX(((e.clientX - left) / width) * 100);
      moveY(((e.clientY - top) / height) * 100);
    };

    section.addEventListener("mousemove", handleMouseMove);
    return () => section.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}
