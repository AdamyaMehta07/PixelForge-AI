"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const examples = [
  { name: "Portrait", prompt: "A studio portrait of an astronaut, soft light" },
  { name: "Landscape", prompt: "Misty mountains at sunrise, wide angle" },
  { name: "Product", prompt: "A perfume bottle on silk, editorial style" },
];

export default function Showcase() {
  const root = useRef(null);
  const [active, setActive] = useState(examples[0]);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".rise", {
          y: 60,
          opacity: 0,
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="grid grid-cols-12 gap-4 px-6 py-24">
      <h2 className="rise col-span-12 text-display font-bold">Try a prompt</h2>

      <div className="rise col-span-12 flex flex-col items-start gap-3 md:col-span-4">
        {examples.map((item) => (
          <button
            key={item.name}
            onClick={() => setActive(item)}
            aria-pressed={active.name === item.name}
            className="w-full cursor-pointer rounded-2xl border border-ivory px-5 py-4 text-left transition hover:translate-x-2 aria-pressed:bg-ivory aria-pressed:text-burgundy"
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="rise col-span-12 flex min-h-72 flex-col justify-between rounded-3xl bg-ivory p-8 text-burgundy md:col-span-8">
        <p className="text-sm uppercase tracking-widest">Sample prompt</p>
        <p className="text-display font-bold">{active.prompt}</p>
        <Link href="/register" className="self-start rounded-full bg-burgundy px-6 py-3 text-ivory transition active:scale-95">
          Create yours
        </Link>
      </div>

      <footer className="col-span-12 mt-16 border-t border-ivory pt-6 text-sm">PixelForge AI</footer>
    </section>
  );
}