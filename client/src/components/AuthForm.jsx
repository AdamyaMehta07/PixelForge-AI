"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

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
  const [state, action, pending] = useActionState(validate.bind(null, isRegister), { values: {}, message: "" });

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".panel", { x: 80, opacity: 0, duration: 0.7, ease: "power3.out" });
        gsap.from(".item", { y: 24, opacity: 0, stagger: 0.08, delay: 0.2 });
        gsap.from(".tile", { y: 120, opacity: 0, stagger: 0.15, duration: 1, ease: "back.out(1.4)" });
        gsap.to(".float", { y: -18, duration: 2.5, stagger: 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
    },
    { scope: root }
  );

  return (
    <main ref={root} className="grid min-h-svh grid-cols-12 overflow-hidden">
      <section className="relative col-span-6 hidden items-center justify-center md:flex" aria-hidden="true">
        <div className="absolute h-96 w-96 rounded-full bg-rosegold opacity-30 blur-3xl" />
        {["-rotate-12 translate-x-10", "z-10", "rotate-12 -translate-x-10"].map((tilt) => (
          <div key={tilt} className={`tile ${tilt}`}>
            <div className="float h-64 w-44 rounded-3xl border border-rosegold bg-linear-to-br from-royal to-burgundy p-4 shadow-2xl">
              <div className="h-36 rounded-2xl bg-linear-to-tr from-rosegold to-ivory" />
              <div className="mt-4 h-2 w-3/4 rounded-full bg-ivory" />
              <div className="mt-2 h-2 w-1/2 rounded-full bg-rosegold" />
            </div>
          </div>
        ))}
      </section>

      <section className="panel col-span-12 flex items-center justify-center bg-ivory px-6 py-12 text-burgundy md:col-span-6 md:rounded-l-[3rem]">
        <form action={action} className="w-full max-w-sm space-y-4">
          <Link href="/" className="item block text-sm font-bold">← PixelForge AI</Link>
          <h1 className="item text-display font-bold">{isRegister ? "Join us" : "Welcome"}</h1>

          {isRegister && (
            <input className={`item ${field}`} name="name" placeholder="Name" aria-label="Name" defaultValue={state.values.name} required />
          )}
          <input className={`item ${field}`} name="email" type="email" placeholder="Email" aria-label="Email" defaultValue={state.values.email} required />

          <div className="item relative">
            <input className={field} name="password" type={show ? "text" : "password"} placeholder="Password" aria-label="Password" required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-sm">
              {show ? "Hide" : "Show"}
            </button>
          </div>

          <button disabled={pending} className="item w-full cursor-pointer rounded-full border border-rosegold bg-royal py-3 font-semibold text-ivory shadow-lg hover:brightness-110 active:brightness-90">
            {isRegister ? "Create account" : "Log in"}
          </button>
          <p role="status" className="text-sm">{state.message}</p>

          <p className="item text-sm">
            {isRegister ? "Already have an account? " : "New here? "}
            <Link href={isRegister ? "/login" : "/register"} className="font-bold underline">
              {isRegister ? "Log in" : "Sign up"}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}