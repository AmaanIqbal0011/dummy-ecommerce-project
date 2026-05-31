'use client'

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import Link from "next/link";

function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden rounded-3xl bg-slate-900 p-10 lg:block">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" aria-hidden />
      <div className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" aria-hidden />

      <div className="relative flex h-full flex-col">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-lg shadow-indigo-500/30">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 12l9 4 9-4"/><path d="M3 17l9 4 9-4"/></svg>
          </span>
          <span className="text-base font-semibold tracking-tight text-white">Lumen</span>
        </Link>

        <div className="mt-auto">
          <h2 className="text-3xl font-semibold tracking-tight text-white">
            Join thousands shopping <span className="text-gradient">smarter</span>.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
            Create your free account in 30 seconds — no credit card required.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              "AI-powered product discovery",
              "Track every order in real time",
              "Member-only deals and early access",
              "Free shipping on orders over $50",
            ].map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-slate-200">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12 5 5 9-11"/></svg>
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const strength = useMemo(() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[A-Z]/.test(password)) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s; // 0-4
  }, [password]);

  const strengthLabel = ["Too short", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = [
    "bg-slate-300 dark:bg-white/10",
    "bg-rose-500",
    "bg-amber-500",
    "bg-indigo-500",
    "bg-emerald-500",
  ][strength];

  const handleRegister = async (e) => {
    e?.preventDefault?.();
    setError("");
    setSuccess("");

    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await response.json();
    setIsSubmitting(false);

    if (!response.ok) {
      setError(data.error || "Failed to create account.");
      return;
    }

    setSuccess("Account created! Redirecting to sign in…");
    setName("");
    setEmail("");
    setPassword("");
    setTimeout(() => router.push("/signin"), 1200);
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

            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Create your account</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Already a member?{" "}
              <Link href="/signin" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-300">
                Sign in
              </Link>
            </p>

            {error && (
              <div className="mt-6 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
                {error}
              </div>
            )}
            {success && (
              <div className="mt-6 flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12 5 5 9-11"/></svg>
                {success}
              </div>
            )}

            <form onSubmit={handleRegister} className="mt-8 space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Full name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`${inputCls} mt-1.5`}
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`${inputCls} mt-1.5`}
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Password</label>
                <div className="relative mt-1.5">
                  <input
                    type={showPwd ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${inputCls} pr-12`}
                    placeholder="At least 8 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="absolute inset-y-0 right-2 my-1 inline-flex items-center justify-center rounded-lg px-2 text-xs font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.05]"
                  >
                    {showPwd ? "Hide" : "Show"}
                  </button>
                </div>
                {password && (
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex flex-1 gap-1">
                      {[0, 1, 2, 3].map((i) => (
                        <span key={i} className={`h-1 flex-1 rounded-full transition ${i < strength ? strengthColor : "bg-slate-200 dark:bg-white/10"}`} />
                      ))}
                    </div>
                    <span className="min-w-16 text-right text-[11px] font-medium text-slate-600 dark:text-slate-400">{strengthLabel}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
              >
                {isSubmitting ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M21 12a9 9 0 1 1-6.2-8.55" strokeLinecap="round"/></svg>
                    Creating account…
                  </>
                ) : (
                  <>
                    Create account
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </>
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
              By creating an account you agree to our <Link href="#" className="underline">Terms</Link> and <Link href="#" className="underline">Privacy</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
