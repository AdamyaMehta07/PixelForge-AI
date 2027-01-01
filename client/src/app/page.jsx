import Link from "next/link";

export default function Home() {
  return (
    <main className="grid min-h-screen grid-cols-12 content-center gap-4 px-6">
      <section className="col-span-12 md:col-span-8 md:col-start-2">
        <p className="text-sm uppercase tracking-widest opacity-70">
          AI Image Generator
        </p>
        <h1 className="mt-4 text-display font-bold">
          Words in. Images out.
        </h1>
        <p className="mt-6 max-w-md">
          Prompt likho, PixelForge usse image bana dega.
        </p>
        <Link
          href="/register"
          className="mt-8 inline-block rounded-full bg-ivory px-8 py-3 font-semibold text-burgundy transition hover:-translate-y-1 active:scale-95"
        >
          Get started
        </Link>
      </section>
    </main>
  );
}