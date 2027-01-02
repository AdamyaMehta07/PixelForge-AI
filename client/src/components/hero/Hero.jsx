"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const root = useRef(null);
  const progress = useRef(0);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".reveal", { y: 40, opacity: 0, stagger: 0.12, duration: 0.8 });
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "+=700",
          pin: true,
          onUpdate: (self) => {
            progress.current = self.progress;
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative h-svh w-full overflow-hidden">
      <svg viewBox="0 0 1000 170" className="reveal absolute inset-x-6 top-24 w-[calc(100%-3rem)]" aria-hidden="true">
        <text x="0" y="145" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="170" fontWeight="800" fill="currentColor">
          PIXELFORGE
        </text>
      </svg>

      <div className="absolute inset-0">
        <HeroScene progress={progress} />
      </div>

      <nav className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-5">
        <span className="font-bold">PixelForge AI</span>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/login" className="underline-offset-4 hover:underline">Log in</Link>
          <Link href="/register" className="rounded-full px-5 py-2 font-semibold transition active:scale-95">Sign up</Link>
        </div>
      </nav>

      <div className="pointer-events-none relative grid h-full grid-cols-12 content-end gap-4 px-6 pb-12">
        <div className="col-span-12 md:col-span-6">
          <h1 className="reveal text-display font-bold">Words in. Images out.</h1>
          <p className="reveal mt-4 max-w-md">Describe your idea and PixelForge turns it into an image.</p>
          <div className="reveal mt-6">
            <Link href="/register" className="pointer-events-auto inline-block rounded-full px-8 py-3 font-semibold transition hover:-translate-y-1 active:scale-95">
              Get started
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}