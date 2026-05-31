import Link from "next/link";

export const metadata = {
  title: "About — Lumen",
  description: "Learn more about Lumen, a modern marketplace built for delightful shopping experiences.",
};

const stats = [
  { v: "10k+", l: "Happy customers" },
  { v: "120+", l: "Countries served" },
  { v: "4.9/5", l: "Average rating" },
  { v: "24/7", l: "Customer support" },
];

const values = [
  {
    title: "Customer obsessed",
    description:
      "Every feature begins with a customer problem. We measure success through the experiences we shape.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "Quality first",
    description: "We curate every product with care so you can shop confidently, every single time.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
        <path d="m9 12 2 2 4-4" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    title: "Built on trust",
    description: "Bank-grade encryption, transparent pricing, and a 30-day return policy — always.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
        <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z" />
      </svg>
    ),
  },
  {
    title: "Sustainably driven",
    description: "Carbon-neutral shipping and partners who care about people, planet, and process.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
        <path d="M12 2a10 10 0 0 1 10 10c0 6-5 10-10 10S2 18 2 12 12 2 12 2z" />
        <path d="M2 12c5 0 10-5 10-10" />
      </svg>
    ),
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-white/5">
        <div className="absolute inset-0 bg-radial-fade" aria-hidden />
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
            About us
          </span>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            We're building the
            <span className="text-gradient"> future of shopping</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
            Lumen is a modern marketplace where AI meets craftsmanship. We help you discover products that feel personal, with a checkout that just works.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="-mt-12 grid gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#0f1020] sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="rounded-2xl bg-slate-50 p-5 dark:bg-white/[0.03]">
              <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{s.l}</dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{s.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Mission */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
            <span className="h-px w-6 bg-indigo-500" /> Our mission
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Make great products feel within reach
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
            We started Lumen with a simple question: what would shopping feel like if every step were thoughtful? From discovery to delivery, we're rebuilding the marketplace experience for the modern web.
          </p>
          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            Powered by Next.js and a tasteful AI layer, Lumen helps you find exactly what you want — even when you don't know how to describe it.
          </p>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-cyan-400/15 blur-2xl" aria-hidden />
          <div className="relative grid grid-cols-2 gap-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03]">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10 text-indigo-600 ring-1 ring-inset ring-indigo-500/20 dark:text-indigo-300">
                  {v.icon}
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">{v.title}</p>
                <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-10 dark:border-white/10 dark:from-[#0f1020] dark:to-[#0b0b14] sm:p-14">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Ready to start shopping?
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-300">
                Browse our curated catalog or create an account to track orders and save favorites.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
                Browse products
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </Link>
              <Link href="/register" className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.06]">
                Create an account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
