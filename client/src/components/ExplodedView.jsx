"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  { title: "Prompt", text: "Write your idea in plain words." },
  { title: "Enhance", text: "AI adds detail to your prompt." },
  { title: "Generate", text: "The model creates your image." },
  { title: "Save", text: "Find it later in your history." },
];

export default function ExplodedView() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=900", pin: true, scrub: 0.5 },
        });
        tl.to(".layer", { z: (i) => i * 100, ease: "none" });
        tl.from(".step", { opacity: 0.2, x: -30, stagger: 0.15 }, 0);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="grid h-svh grid-cols-12 content-center gap-4 overflow-hidden bg-ivory px-6 text-burgundy">
      <div className="col-span-12 md:col-span-6">
        <h2 className="text-display font-bold">How it works</h2>
        <ol className="mt-6">
          {steps.map((step, i) => (
            <li key={step.title} className="step mt-3 border-t border-burgundy pt-3">
              <p className="font-bold">{i + 1}. {step.title}</p>
              <p className="text-sm">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="col-span-12 hidden h-[28rem] items-end justify-center pb-16 md:col-span-6 md:flex">
        <div className="relative h-40 w-64" style={{ transformStyle: "preserve-3d", transform: "rotateX(55deg) rotateZ(-35deg)" }}>
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="layer absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-ivory bg-burgundy font-bold text-ivory shadow-xl"
              style={{ transform: `translateZ(${i * 6}px)` }}
            >
              {step.title}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}