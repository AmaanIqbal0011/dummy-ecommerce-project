'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";

function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden rounded-3xl bg-slate-900 p-10 lg:block">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl" aria-hidden />
      <div className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" aria-hidden />

      <div className="relative flex h-full flex-col">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-lg shadow-indigo-500/30">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 12l9 4 9-4"/><path d="M3 17l9 4 9-4"/></svg>
          </span>
          <span className="text-base font-semibold tracking-tight text-white">Lumen</span>
        </Link>

        <div className="mt-auto">
          <h2 className="text-3xl font-semibold tracking-tight text-white">
            Welcome back to <span className="text-gradient">Lumen</span>.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
            Sign in to track your orders, save favorites, and unlock member-only deals.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              { k: "10k+", v: "Customers" },
              { k: "4.9★", v: "Avg rating" },
              { k: "120+", v: "Countries" },
              { k: "24/7", v: "Support" },
            ].map((b) => (
              <div key={b.v} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                <p className="text-xl font-semibold text-white">{b.k}</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">{b.v}</p>
              </div>
            ))}
          </div>

          <figure className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
            <div className="flex items-center text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              ))}
            </div>
            <blockquote className="mt-3 text-sm leading-6 text-slate-200">
              “The cleanest checkout I've used in years. Found exactly what I needed in seconds.”
            </blockquote>
            <figcaption className="mt-3 text-xs text-slate-400">— Avery R., verified buyer</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (session) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm dark:border-white/10 dark:bg-[#0f1020]">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">You're already signed in</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Signed in as {session.user?.name || session.user?.email}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">
              Continue shopping
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="inline-flex rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    setIsSubmitting(true);
    const result = await signIn("credentials", {
      redirect: false,
      email: email.toLowerCase().trim(),
      password,
    });
    setIsSubmitting(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }
    router.push("/");
    router.refresh();
  };

  const inputCls =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <BrandPanel />

        <div className="flex items-center justify-center">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <Link href="/" className="inline-flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-lg shadow-indigo-500/30">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 12l9 4 9-4"/><path d="M3 17l9 4 9-4"/></svg>
                </span>
                <span className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">Lumen</span>
              </Link>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Sign in</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              New to Lumen?{" "}
              <Link href="/register" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-300">
                Create an account
              </Link>
            </p>

            {error && (
              <div className="mt-6 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSignIn} className="mt-8 space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`${inputCls} mt-1.5`}
                  required
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Password</label>
                  <Link href="#" className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-300">Forgot?</Link>
                </div>
                <div className="relative mt-1.5">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`${inputCls} pr-12`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="absolute inset-y-0 right-2 my-1 inline-flex items-center justify-center rounded-lg px-2 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.05]"
                  >
                    {showPwd ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
              >
                {isSubmitting ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M21 12a9 9 0 1 1-6.2-8.55" strokeLinecap="round"/></svg>
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </>
                )}
              </button>
            </form>

            <div className="my-8 flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
              or continue with
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button type="button" disabled className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 opacity-60 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden><path fill="#EA4335" d="M12 11v3.4h5.6c-.24 1.4-1.7 4.1-5.6 4.1-3.36 0-6.1-2.78-6.1-6.2S8.64 6.1 12 6.1c1.92 0 3.2.82 3.94 1.52l2.68-2.6C16.94 3.5 14.7 2.5 12 2.5 6.76 2.5 2.5 6.76 2.5 12s4.26 9.5 9.5 9.5c5.5 0 9.14-3.86 9.14-9.3 0-.62-.06-1.1-.14-1.6H12z"/></svg>
                Google
              </button>
              <button type="button" disabled className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 opacity-60 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M16.365 1.43c0 1.14-.42 2.18-1.24 3.07-.88.95-2.04 1.51-3.21 1.43-.13-1.1.42-2.27 1.21-3.06.88-.92 2.16-1.5 3.24-1.44zm3.49 17.05c-.6 1.39-.88 2.01-1.65 3.24-1.07 1.71-2.59 3.84-4.46 3.86-1.66.02-2.09-1.08-4.34-1.07-2.25.01-2.72 1.09-4.39 1.07-1.87-.02-3.31-1.95-4.39-3.66C-.06 18.42-.32 13.16 1.66 10.36c1.41-2 3.63-3.16 5.72-3.16 2.13 0 3.47 1.16 5.23 1.16 1.71 0 2.75-1.16 5.21-1.16 1.86 0 3.83 1.01 5.23 2.76-4.6 2.52-3.85 9.06.81 8.52z"/></svg>
                Apple
              </button>
            </div>

            <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
              By signing in you agree to our <Link href="#" className="underline">Terms</Link> and <Link href="#" className="underline">Privacy</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
