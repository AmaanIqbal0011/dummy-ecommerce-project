'use client'

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "@/context/cart-context";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const steps = [
  { id: 1, label: "Cart" },
  { id: 2, label: "Shipping" },
  { id: 3, label: "Payment" },
];

export default function CheckoutClient() {
  const router = useRouter();
  const { data: session } = useSession();
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || "");
      setEmail(session.user.email || "");
    }
  }, [session]);

  const subtotal = cartTotal;
  const shipping = cartItems.length ? (cartTotal > 50 ? 0 : 15) : 0;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    setErrorMsg("");
    if (!name || !email || !address || !city || !postalCode || !country) {
      setErrorMsg("Please complete all shipping details before continuing.");
      return;
    }

    if (cartItems.length === 0) {
      setErrorMsg("Your cart is empty. Add items before checking out.");
      return;
    }

    setIsSubmitting(true);

    const orderData = {
      customer: { name, email, address, city, postalCode, country },
      items: cartItems.map((item) => ({
        productId: item.id,
        title: item.title,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
      })),
      subtotal,
      shipping,
      total,
      notes,
    };

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data?.error || "Unable to place order.");

      clearCart();
      router.push("/orders");
    } catch (error) {
      console.error(error);
      setErrorMsg(error.message || "Something went wrong while placing your order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputCls =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500";

  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-radial-fade" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
              <span className="h-px w-6 bg-indigo-500" /> Checkout
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Complete your order
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z"/></svg>
            SSL secure checkout
          </div>
        </div>

        {/* Progress */}
        <ol className="mb-10 flex items-center gap-2">
          {steps.map((s, i) => {
            const active = s.id <= 2;
            return (
              <li key={s.id} className="flex flex-1 items-center gap-2">
                <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ring-1 ring-inset transition ${
                  active
                    ? "bg-slate-900 text-white ring-slate-900 dark:bg-white dark:text-slate-900 dark:ring-white"
                    : "bg-white text-slate-400 ring-slate-200 dark:bg-white/[0.04] dark:text-slate-500 dark:ring-white/10"
                }`}>
                  {s.id}
                </span>
                <span className={`text-sm font-medium ${active ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>
                  {s.label}
                </span>
                {i < steps.length - 1 && <span className="ml-2 hidden h-px flex-1 bg-slate-200 sm:block dark:bg-white/10" />}
              </li>
            );
          })}
        </ol>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <section>
            {errorMsg && (
              <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
                {errorMsg}
              </div>
            )}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0f1020] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Shipping details</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Where should we deliver your order?</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Full name</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} className={`${inputCls} mt-1.5`} placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Email address</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputCls} mt-1.5`} placeholder="you@example.com" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Street address</label>
                  <input value={address} onChange={(e) => setAddress(e.target.value)} className={`${inputCls} mt-1.5`} placeholder="123 Main Street, Apt 4B" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">City</label>
                  <input value={city} onChange={(e) => setCity(e.target.value)} className={`${inputCls} mt-1.5`} placeholder="San Francisco" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Postal code</label>
                  <input value={postalCode} onChange={(e) => setPostalCode(e.target.value)} className={`${inputCls} mt-1.5`} placeholder="94103" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Country</label>
                  <input value={country} onChange={(e) => setCountry(e.target.value)} className={`${inputCls} mt-1.5`} placeholder="United States" />
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0f1020] sm:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 11h20"/></svg>
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Payment method</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">All transactions are encrypted and secure</p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-indigo-500 bg-indigo-50/40 p-4 transition dark:bg-indigo-500/10">
                  <input type="radio" name="pay" defaultChecked className="mt-1 h-4 w-4 accent-indigo-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Cash on Delivery</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">Pay when your order arrives.</p>
                  </div>
                </label>
                <label className="flex cursor-not-allowed items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 opacity-60 dark:border-white/10 dark:bg-white/[0.03]">
                  <input type="radio" name="pay" disabled className="mt-1 h-4 w-4" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Card payment</p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">Coming soon.</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0f1020] sm:p-8">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Order notes (optional)</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any delivery instructions?"
                className={`${inputCls} mt-4 min-h-28 resize-y`}
              />
            </div>

            <button
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-4 text-base font-semibold text-white shadow-md transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              {isSubmitting ? (
                <>
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M21 12a9 9 0 1 1-6.2-8.55" strokeLinecap="round"/></svg>
                  Placing your order…
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z"/></svg>
                  Place order — ${total.toFixed(2)}
                </>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
              By placing this order you agree to our <Link href="#" className="underline">terms</Link> and <Link href="#" className="underline">privacy policy</Link>.
            </p>
          </section>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#0f1020]">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Your order</h2>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  {cartItems.length} item{cartItems.length === 1 ? "" : "s"}
                </span>
              </div>

              <div className="mt-5 max-h-80 space-y-3 overflow-y-auto pr-1">
                {cartItems.length ? (
                  cartItems.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3 dark:bg-white/[0.03]">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white dark:bg-white/[0.05]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                        <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-900 px-1 text-[10px] font-semibold text-white dark:bg-white dark:text-slate-900">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-sm font-medium text-slate-900 dark:text-white">{item.title}</p>
                        <div className="mt-1 inline-flex items-center gap-1 rounded-lg bg-white p-0.5 shadow-sm dark:bg-white/[0.05]">
                          <button onClick={() => updateQuantity(item.id, -1)} className="h-6 w-6 rounded-md text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.08]">−</button>
                          <span className="min-w-5 text-center text-xs font-semibold text-slate-900 dark:text-white">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="h-6 w-6 rounded-md text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.08]">+</button>
                          <button onClick={() => removeFromCart(item.id)} aria-label="remove" className="ml-1 rounded-md px-1 text-[10px] text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10">Remove</button>
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))
                ) : (
                  <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-white/[0.03] dark:text-slate-300">
                    Your cart is empty. <Link href="/" className="font-semibold text-indigo-600 dark:text-indigo-300">Browse products</Link>.
                  </p>
                )}
              </div>

              <div className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm dark:border-white/10">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Subtotal</span>
                  <span className="font-medium text-slate-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>Shipping</span>
                  <span className="font-medium text-slate-900 dark:text-white">{shipping === 0 ? <span className="text-emerald-600 dark:text-emerald-400">Free</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900 dark:border-white/10 dark:text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <ul className="grid grid-cols-3 gap-2 text-center text-[11px] text-slate-500 dark:text-slate-400">
              <li className="rounded-xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/[0.03]">SSL encrypted</li>
              <li className="rounded-xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/[0.03]">30-day returns</li>
              <li className="rounded-xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/[0.03]">24/7 support</li>
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}
