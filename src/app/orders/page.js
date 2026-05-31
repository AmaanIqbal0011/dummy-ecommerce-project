import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDb from "@/lib/db";
import Order from "@/models/order";
import User from "@/models/user";

export const metadata = {
  title: "Orders — Lumen",
  description: "Track and review your order history.",
};

const formatDate = (value) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

const statusStyles = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20",
  confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20",
  shipped: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:ring-indigo-500/20",
  delivered: "bg-slate-100 text-slate-800 ring-slate-200 dark:bg-white/[0.05] dark:text-slate-100 dark:ring-white/10",
  canceled: "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/20",
};

const statusDot = {
  pending: "bg-amber-500",
  confirmed: "bg-emerald-500",
  shipped: "bg-indigo-500",
  delivered: "bg-slate-500",
  canceled: "bg-rose-500",
};

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/signin");
  }

  await connectDb();

  const orders = await Order.find({
    $or: [
      { user: session.user.id },
      { "customer.email": session.user.email },
    ],
  })
    .sort({ createdAt: -1 })
    .lean();

  const totalSpent = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const totalItems = orders.reduce((sum, o) => sum + (o.items?.length || 0), 0);

  return (
    <div className="relative">
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-radial-fade" aria-hidden />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
              <span className="h-px w-6 bg-indigo-500" /> Account
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Your orders
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
              Welcome back, {session.user.name?.split(" ")[0] || "friend"}. Here is your full order history with statuses and details.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-indigo-400/40"
          >
            Continue shopping
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>

        {/* Summary stats */}
        {orders.length > 0 && (
          <div className="mb-10 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Total orders", value: orders.length },
              { label: "Items purchased", value: totalItems },
              { label: "Total spent", value: formatCurrency(totalSpent) },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
                <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{s.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{s.value}</p>
              </div>
            ))}
          </div>
        )}

        {orders.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05"/><path d="M12 22.08V12"/></svg>
            </div>
            <p className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">No orders yet</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
              When you place an order, it will appear here. Browse the catalog to get started.
            </p>
            <Link href="/" className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">
              Browse products
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <article
                key={order._id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-[#0f1020]"
              >
                {/* Top bar */}
                <div className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50/50 px-6 py-4 dark:border-white/5 dark:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Order ID</p>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-slate-900 dark:text-white">#{order._id.toString().slice(-10).toUpperCase()}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Placed</p>
                      <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-200">{formatDate(order.createdAt)}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Total</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">{formatCurrency(order.total)}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[order.status] ?? statusStyles.pending}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${statusDot[order.status] ?? statusDot.pending}`} />
                    {order.status}
                  </span>
                </div>

                {/* Body */}
                <div className="grid gap-6 p-6 lg:grid-cols-[1.6fr_1fr]">
                  {/* Items */}
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={`${order._id}-${item.productId}`}
                        className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-3 dark:border-white/5 dark:bg-white/[0.02]"
                      >
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-white/[0.05]">
                          <Image src={item.image} alt={item.title} fill className="object-cover" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Qty {item.quantity} · {formatCurrency(item.price)} each</p>
                        </div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-slate-50 p-5 dark:bg-white/[0.03]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Ship to</p>
                      <div className="mt-3 space-y-1 text-sm text-slate-700 dark:text-slate-200">
                        <p className="font-semibold text-slate-900 dark:text-white">{order.customer.name}</p>
                        <p>{order.customer.email}</p>
                        <p>{order.customer.address}</p>
                        <p>{order.customer.city}, {order.customer.postalCode}</p>
                        <p>{order.customer.country}</p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-5 dark:bg-white/[0.03]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Summary</p>
                      <div className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                        <div className="flex justify-between"><span>Items</span><span>{order.items.length}</span></div>
                        <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span>{formatCurrency(order.shipping)}</span></div>
                        <div className="flex justify-between border-t border-slate-200 pt-2 font-semibold text-slate-900 dark:border-white/10 dark:text-white">
                          <span>Total</span><span>{formatCurrency(order.total)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
