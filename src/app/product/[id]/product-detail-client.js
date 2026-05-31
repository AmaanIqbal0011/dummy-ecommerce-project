'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/cart-context";

export default function ProductDetailClient({ product }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="relative">
      {/* Soft background */}
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-radial-fade" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white">Shop</Link>
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 18 6-6-6-6"/></svg>
          <span className="capitalize">{product.category}</span>
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 18 6-6-6-6"/></svg>
          <span className="line-clamp-1 max-w-xs text-slate-900 dark:text-white">{product.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Gallery */}
          <div>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
              <div className="relative aspect-[4/3]">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur dark:bg-black/50 dark:text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> In stock
              </div>
            </div>
            {/* Thumbnails (single image fallback) */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`relative aspect-square overflow-hidden rounded-2xl border ${
                    i === 0
                      ? "border-indigo-500 ring-2 ring-indigo-200 dark:ring-indigo-500/30"
                      : "border-slate-200 hover:border-indigo-300 dark:border-white/10 dark:hover:border-indigo-400/40"
                  } bg-white dark:bg-white/[0.03]`}
                >
                  <Image src={product.image} alt="" fill className="object-cover opacity-90" />
                </button>
              ))}
            </div>
          </div>

          {/* Buy panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#0f1020]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                {product.category}
              </span>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {product.title}
              </h1>

              <div className="mt-3 flex items-center gap-2">
                <div className="flex items-center text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-300">4.9 · 128 reviews</span>
              </div>

              <div className="mt-6 flex items-end gap-3">
                <p className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  ${Number(product.price).toFixed(2)}
                </p>
                <p className="mb-1 text-sm font-medium text-slate-400 line-through">
                  ${(Number(product.price) * 1.25).toFixed(2)}
                </p>
                <span className="mb-1 inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  -20%
                </span>
              </div>

              {/* Quantity */}
              <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-50 p-2 dark:bg-white/[0.03]">
                <span className="px-3 text-sm font-medium text-slate-600 dark:text-slate-300">Quantity</span>
                <div className="inline-flex items-center gap-1 rounded-xl bg-white p-1 shadow-sm dark:bg-white/[0.05]">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.08]"
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span className="min-w-8 text-center text-sm font-semibold text-slate-900 dark:text-white">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.08]"
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  onClick={handleAdd}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-[0.99] dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                >
                  {added ? (
                    <>
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12 5 5 9-11"/></svg>
                      Added!
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 6h15l-1.5 9h-13z"/><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg>
                      Add to cart
                    </>
                  )}
                </button>
                <Link
                  href="/cart"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-indigo-400/40"
                >
                  View cart
                </Link>
              </div>

              {/* Trust strip */}
              <ul className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-200 pt-6 dark:border-white/10">
                {[
                  { t: "Free shipping", s: "Over $50" },
                  { t: "30-day returns", s: "No questions" },
                  { t: "Secure payment", s: "SSL · 3D" },
                ].map((b) => (
                  <li key={b.t} className="text-center">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">{b.t}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{b.s}</p>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
              Estimated delivery: <span className="font-semibold text-slate-700 dark:text-slate-200">3–5 business days</span>
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-white/[0.03]">
            {[
              { id: "description", label: "Description" },
              { id: "details", label: "Details" },
              { id: "shipping", label: "Shipping" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  tab === t.id
                    ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-[#0f1020]">
            {tab === "description" && (
              <div className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
                <p className="text-base leading-7">{product.description}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Designed with attention to detail and built to last, every Lumen pick is selected by our team to make sure it earns a place in your life.
                </p>
              </div>
            )}
            {tab === "details" && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Category", product.category],
                  ["SKU", String(product._id || product.id || "—").slice(-8).toUpperCase()],
                  ["Stock", "Available"],
                  ["Warranty", "1 year"],
                  ["Material", "Premium"],
                  ["Origin", "Curated worldwide"],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm dark:bg-white/[0.03]">
                    <span className="text-slate-500 dark:text-slate-400">{k}</span>
                    <span className="font-medium text-slate-900 dark:text-white">{v}</span>
                  </li>
                ))}
              </ul>
            )}
            {tab === "shipping" && (
              <div className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <p>Standard delivery in <span className="font-semibold">3–5 business days</span>. Express options available at checkout.</p>
                <p>Free shipping on orders over $50. International orders may be subject to import duties.</p>
                <p>Returns are easy — start one any time within 30 days from your orders page.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
