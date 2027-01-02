"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  {
    title: "Prompt",
    text: "Write your idea in plain words.",
    visual: (
      <p className="w-full rounded-xl border border-burgundy p-4 text-sm">
        A lighthouse at sunset<span className="animate-pulse">|</span>
      </p>
    ),
  },
  {
    title: "Enhance",
    text: "AI adds detail to your prompt.",
    visual: (
      <div className="flex flex-wrap justify-center gap-2">
        {["golden hour", "wide angle", "soft mist", "high detail", "cinematic"].map((tag) => (
          <span key={tag} className="rounded-full bg-burgundy px-3 py-1 text-sm text-ivory">
            {tag}
          </span>
        ))}
      </div>
    ),
  },
  {
    title: "Generate",
    text: "The model creates your image.",
    visual: (
      <svg viewBox="0 0 200 150" className="w-full rounded-xl bg-burgundy text-ivory" fill="currentColor" aria-hidden="true">
        <circle cx="140" cy="55" r="24" />
        <path d="M0 150 L60 80 L105 125 L140 100 L200 150Z" opacity="0.6" />
        <path d="M45 150 L52 55 H68 L75 150Z" />
        <rect x="50" y="42" width="20" height="13" />
      </svg>
    ),
  },
  {
    title: "Save",
    text: "Find it later in your history.",
    visual: (
      <div className="grid w-full grid-cols-3 gap-2" aria-hidden="true">
        {[1, 0.7, 0.45, 0.6, 1, 0.8].map((shade, i) => (
          <span key={i} className="aspect-square rounded-lg bg-burgundy" style={{ opacity: shade }} />
        ))}
      </div>
    ),
  },
];

export default function ExplodedView() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.from(".card", {
          x: (i, el) => el.parentElement.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
          y: (i) => i * -12,
          rotation: (i) => (i - 1.5) * 7,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=800",
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="flex min-h-svh flex-col justify-center overflow-hidden bg-ivory px-6 py-16 text-burgundy">
      <h2 className="text-center text-display font-bold">How it works</h2>

      <ol className="relative mt-12 grid grid-cols-12 gap-4">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="card col-span-12 flex flex-col rounded-3xl border-2 border-burgundy bg-ivory p-5 shadow-2xl md:col-span-3"
          >
            <p className="text-sm font-bold">0{i + 1}</p>
            <div className="flex h-52 items-center justify-center">{step.visual}</div>
            <h3 className="font-bold">{step.title}</h3>
            <p className="text-sm">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}