"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const prompts = ["A neon tiger in the rain", "Castle above the clouds", "Retro car at sunset", "Koi fish in ink style"];
const perks = ["Smart prompt enhancement", "Your own image history", "Delete anytime"];
const art = [
  { title: "Sunset", tilt: "-rotate-12", shape: <circle cx="50" cy="55" r="26" /> },
  { title: "Peaks", tilt: "z-10 -translate-y-6", shape: <path d="M0 100 L35 40 L55 70 L72 50 L100 100Z" /> },
  { title: "Orbit", tilt: "rotate-12", shape: <path d="M50 18 L61 43 L88 46 L68 64 L74 91 L50 77 L26 91 L32 64 L12 46 L39 43Z" /> },
];

function validate(isRegister, _previous, formData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email")).trim();
  const password = String(formData.get("password"));
  const values = { name, email };

  if (isRegister && name.length < 2) return { values, message: "Please enter your name." };
  if (password.length < 8) return { values, message: "Password needs at least 8 characters." };
  return { values, message: "Looks good. The server is not connected yet." };
}

const field =
  "w-full rounded-xl border-2 border-rosegold bg-transparent px-4 py-3 outline-none transition focus:border-royal focus:shadow-lg";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const root = useRef(null);
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const [state, action, pending] = useActionState(validate.bind(null, isRegister), { values: {}, message: "" });
  const strength = Math.min(4, Math.floor(password.length / 3));

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".item", { y: 24, opacity: 0, stagger: 0.06 });
        gsap.from(".tile", { y: 120, opacity: 0, stagger: 0.15, duration: 1, ease: "back.out(1.4)" });
        gsap.to(".float", { y: -16, duration: 2.5, stagger: 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".track", { xPercent: -50, duration: 20, repeat: -1, ease: "none" });
      });
    },
    { scope: root }
  );

  return (
    <main ref={root} className="grid min-h-svh grid-cols-12">
      <section className="relative col-span-6 hidden min-w-0 flex-col justify-between gap-8 overflow-hidden py-10 md:flex">
        <div className="absolute left-1/4 top-1/3 h-96 w-96 rounded-full bg-rosegold opacity-30 blur-3xl" />
        <h2 className="item relative px-10 text-display font-bold">Turn words into art.</h2>

        <div className="relative flex justify-center" aria-hidden="true">
          {art.map((card) => (
            <div key={card.title} className={`tile -mx-2 ${card.tilt}`}>
              <div className="float h-60 w-40 rounded-3xl border border-rosegold bg-royal p-3 shadow-2xl">
                <svg viewBox="0 0 100 100" className="rounded-2xl bg-linear-to-br from-rosegold to-ivory text-burgundy" fill="currentColor">
                  {card.shape}
                </svg>
                <p className="mt-4 text-sm font-bold">{card.title}</p>
                <div className="mt-2 h-2 w-2/3 rounded-full bg-rosegold" />
              </div>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden" aria-hidden="true">
          <div className="track flex w-max">
            {[...prompts, ...prompts].map((text, i) => (
              <span key={i} className="mr-4 whitespace-nowrap rounded-full border border-rosegold px-4 py-2 text-sm">
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="col-span-12 flex items-center justify-center bg-ivory px-6 py-10 text-burgundy md:col-span-6 md:rounded-l-[3rem]">
        <form action={action} className="w-full max-w-sm space-y-4">
          <Link href="/" className="item block text-sm font-bold">← PixelForge AI</Link>

          <div className="item grid grid-cols-2 gap-1 rounded-2xl border border-rosegold p-1 text-center text-sm font-bold">
            <Link href="/login" className={`rounded-xl py-2 ${!isRegister ? "bg-royal text-ivory" : ""}`}>Log in</Link>
            <Link href="/register" className={`rounded-xl py-2 ${isRegister ? "bg-royal text-ivory" : ""}`}>Sign up</Link>
          </div>

          <h1 className="item text-display font-bold">{isRegister ? "Join us" : "Welcome"}</h1>
          <p className="item">{isRegister ? "Create your account to start making images." : "Log in to continue creating."}</p>

          {isRegister && (
            <input className={`item ${field}`} name="name" placeholder="Name" aria-label="Name" defaultValue={state.values.name} required />
          )}
          <input className={`item ${field}`} name="email" type="email" placeholder="Email" aria-label="Email" defaultValue={state.values.email} required />

          <div className="item relative">
            <input className={field} name="password" type={show ? "text" : "password"} placeholder="Password" aria-label="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-sm">
              {show ? "Hide" : "Show"}
            </button>
          </div>

          {isRegister && (
            <div className="item grid grid-cols-4 gap-2" aria-hidden="true">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className={`h-1.5 rounded-full transition ${n <= strength ? "bg-royal" : "bg-rosegold opacity-30"}`} />
              ))}
            </div>
          )}

          <button disabled={pending} className="item w-full cursor-pointer rounded-full border border-rosegold bg-royal py-3 font-semibold text-ivory shadow-lg hover:brightness-110 active:brightness-90">
            {isRegister ? "Create account" : "Log in"}
          </button>
          <p role="status" className="text-sm">{state.message}</p>

          <ul className="item space-y-1 border-t border-rosegold pt-4 text-sm">
            {perks.map((perk) => (
              <li key={perk}>✦ {perk}</li>
            ))}
          </ul>
        </form>
      </section>
    </main>
  );
}