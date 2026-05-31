'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/cart-context";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartCount, cartTotal } = useCart();
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const discount = promoApplied ? cartTotal * 0.1 : 0;
  const shipping = cartItems.length ? (cartTotal > 50 ? 0 : 15) : 0;
  const total = cartTotal - discount + shipping;

  const applyPromo = () => {
    if (promo.trim().toLowerCase() === "lumen10") setPromoApplied(true);
  };

  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-radial-fade" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
              <span className="h-px w-6 bg-indigo-500" /> Shopping cart
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Your bag
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {cartCount} item{cartCount === 1 ? "" : "s"} ready for checkout
            </p>
          </div>
          {cartItems.length > 0 && (
            <Link
              href="/checkout"
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              Continue to checkout
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
          )}
        </div>

        {cartItems.length ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-3xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/40"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-white/[0.04] sm:h-28 sm:w-28">
                      <Image src={item.image} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">{item.title}</h2>
                          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">${item.price.toFixed(2)} each</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 6h18"/><path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>
                        </button>
                      </div>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                        <div className="inline-flex items-center gap-1 rounded-xl bg-slate-50 p-1 dark:bg-white/[0.04]">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition hover:bg-white hover:shadow-sm dark:text-slate-200 dark:hover:bg-white/[0.08]"
                          >
                            −
                          </button>
                          <span className="min-w-8 text-center text-sm font-semibold text-slate-900 dark:text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition hover:bg-white hover:shadow-sm dark:text-slate-200 dark:hover:bg-white/[0.08]"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-lg font-semibold text-slate-900 dark:text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
                Continue shopping
              </Link>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#0f1020]">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Order summary</h2>

                <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartCount} items)</span>
                    <span className="font-medium text-slate-900 dark:text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {shipping === 0 ? <span className="text-emerald-600 dark:text-emerald-400">Free</span> : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                      <span>Promo (LUMEN10)</span>
                      <span>−${discount.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                {/* Promo */}
                <div className="mt-5 flex gap-2">
                  <input
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="Promo code"
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                  />
                  <button
                    onClick={applyPromo}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
                  >
                    Apply
                  </button>
                </div>
                {!promoApplied && (
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Try <span className="font-mono font-semibold">LUMEN10</span> for 10% off</p>
                )}

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5 dark:border-white/10">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Total</span>
                  <span className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">${total.toFixed(2)}</span>
                </div>

                <Link
                  href="/checkout"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7.5" cy="18.5" r="1.5"/><circle cx="17.5" cy="18.5" r="1.5"/></svg>
                  Secure checkout
                </Link>

                <ul className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] text-slate-500 dark:text-slate-400">
                  <li className="rounded-lg bg-slate-50 p-2 dark:bg-white/[0.03]">Free returns</li>
                  <li className="rounded-lg bg-slate-50 p-2 dark:bg-white/[0.03]">SSL secure</li>
                  <li className="rounded-lg bg-slate-50 p-2 dark:bg-white/[0.03]">24/7 support</li>
                </ul>
              </div>
            </aside>
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 6h15l-1.5 9h-13z"/><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg>
            </div>
            <p className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">Your cart is empty</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-400">
              Looks like you haven't added anything yet. Start exploring our curated catalog.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              Browse products
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
