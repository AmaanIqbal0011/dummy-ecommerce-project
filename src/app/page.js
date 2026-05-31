'use client'

import { Suspense, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/cart-context";

const valueProps = [
  {
    title: "AI-powered search",
    description: "Find what you want in plain English — our search understands intent.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    title: "Free shipping",
    description: "On every order over $50. Tracked delivery you can rely on.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
        <path d="M3 7h11v9H3z" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7.5" cy="18.5" r="1.5" /><circle cx="17.5" cy="18.5" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Secure checkout",
    description: "Bank-grade encryption with multiple secure payment options.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
        <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3z" />
      </svg>
    ),
  },
  {
    title: "30-day returns",
    description: "Not the right fit? Send it back hassle-free within 30 days.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
        <path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" />
      </svg>
    ),
  },
];

function ProductSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.03]">
      <div className="skeleton h-56 w-full" />
      <div className="space-y-3 p-5">
        <div className="skeleton h-3 w-20 rounded-full" />
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-9 w-full rounded-full" />
      </div>
    </div>
  );
}

function HomeInner() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState(urlQuery);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    if (urlQuery) {
      // Trigger AI search using the URL param
      setQuery(urlQuery);
      setSearching(true);
      fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: urlQuery }),
      })
        .then((r) => r.json())
        .then((data) => setProducts(data.products || []))
        .catch((err) => console.error("Search error:", err))
        .finally(() => {
          setSearching(false);
          setLoading(false);
        });
      return;
    }
    setLoading(true);
    fetch("/api/product")
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Error fetching products:", err))
      .finally(() => setLoading(false));
  }, [urlQuery]);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [products]);

  const visibleProducts = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      setSearching(true);
      const response = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Search failed");
      setProducts(data.products || []);
      setActiveCategory("All");
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setSearching(false);
    }
  };

  const resetSearch = async () => {
    setQuery("");
    setLoading(true);
    try {
      const res = await fetch("/api/product");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
      setActiveCategory("All");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-fade" aria-hidden />
        <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 backdrop-blur dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              New: AI-powered search is live
            </span>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Discover products you'll
              <span className="text-gradient"> genuinely love</span>.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-base text-slate-600 dark:text-slate-300 sm:text-lg">
              A modern marketplace with curated picks, smart recommendations, and a checkout experience designed to feel effortless.
            </p>

            {/* Search bar */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3">
              <div className="relative w-full max-w-2xl">
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-indigo-500/30 via-violet-500/30 to-cyan-400/30 opacity-70 blur-md" aria-hidden />
                <div className="relative flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-[#0f1020]">
                  <div className="pl-3 text-slate-400">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg>
                  </div>
                  <input
                    onChange={(e) => setQuery(e.target.value)}
                    value={query}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    type="text"
                    placeholder="Try “a gift for my dad who loves hiking”…"
                    className="w-full bg-transparent px-2 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
                  />
                  {query && (
                    <button
                      onClick={resetSearch}
                      className="hidden rounded-full px-3 py-2 text-xs font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white sm:inline"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    onClick={handleSearch}
                    disabled={searching}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                  >
                    {searching ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M21 12a9 9 0 1 1-6.2-8.55" strokeLinecap="round"/></svg>
                        Searching
                      </>
                    ) : (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/></svg>
                        Ask AI
                      </>
                    )}
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Press <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-white/10 dark:bg-white/[0.04]">Enter</kbd> to search</p>
            </div>

            {/* Stats */}
            <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-6 border-t border-slate-200 pt-8 dark:border-white/10">
              {[
                { v: "10k+", l: "Products" },
                { v: "4.9/5", l: "Avg rating" },
                { v: "120+", l: "Countries" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <dt className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">{s.l}</dt>
                  <dd className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v) => (
            <div
              key={v.title}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/40"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10 text-indigo-600 ring-1 ring-inset ring-indigo-500/20 transition group-hover:from-indigo-500/20 group-hover:to-violet-500/20 dark:text-indigo-300">
                {v.icon}
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">{v.title}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{v.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
              <span className="h-px w-6 bg-indigo-500" /> Catalog
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Featured products
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
              Hand-picked items refreshed weekly. Filter by category to find exactly what you need.
            </p>
          </div>
          {!loading && products.length > 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Showing <span className="font-semibold text-slate-900 dark:text-white">{visibleProducts.length}</span> of {products.length}
            </p>
          )}
        </div>

        {/* Category pills */}
        {categories.length > 1 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((c) => {
              const active = activeCategory === c;
              return (
                <button
                  key={c}
                  onClick={() => setActiveCategory(c)}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium capitalize transition ${
                    active
                      ? "border-transparent bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900"
                      : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-white"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        )}

        {/* Grid */}
        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))}
            </div>
          ) : visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleProducts.map((product) => {
                const productId = product.id || product._id?.toString();
                return (
                  <article
                    key={productId}
                    className="card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-indigo-400/40"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-white/[0.04]">
                      <Link href={`/product/${productId}`} className="block h-full w-full" aria-label={product.title}>
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
                        <span className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur dark:bg-black/50 dark:text-slate-200">
                          {product.category}
                        </span>
                        <button
                          type="button"
                          aria-label="Save to favorites"
                          className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur transition hover:text-rose-500 dark:bg-black/50 dark:text-slate-200"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden>
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        ))}
                        <span className="ml-1 text-xs font-medium text-slate-500 dark:text-slate-400">(128)</span>
                      </div>
                      <h3 className="mt-2 line-clamp-1 text-base font-semibold text-slate-900 dark:text-white">
                        <Link href={`/product/${productId}`} className="transition hover:text-indigo-600 dark:hover:text-indigo-300">
                          {product.title}
                        </Link>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{product.description}</p>

                      <div className="mt-5 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Price</p>
                          <p className="text-lg font-semibold text-slate-900 dark:text-white">
                            ${Number(product.price).toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-600 active:scale-[0.98] dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400 dark:hover:text-white"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden><path d="M12 5v14M5 12h14"/></svg>
                          Add
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg>
              </div>
              <p className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">No products match your filter</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Try a different category or clear your search.</p>
              <button
                onClick={resetSearch}
                className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-10 sm:p-14">
          <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-500/30 blur-3xl" aria-hidden />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" aria-hidden />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
                Members save more
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Create your account in 30 seconds
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-slate-300">
                Track orders, save favorites, and unlock member-only deals. No credit card required to get started.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/register" className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                  Create account
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </Link>
                <Link href="/signin" className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                  Sign in
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { k: "Free", v: "Returns" },
                  { k: "24/7", v: "Support" },
                  { k: "Secure", v: "Payments" },
                  { k: "Fast", v: "Shipping" },
                ].map((b) => (
                  <div key={b.v} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                    <p className="text-xl font-semibold text-white">{b.k}</p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">{b.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeInner />
    </Suspense>
  );
}
