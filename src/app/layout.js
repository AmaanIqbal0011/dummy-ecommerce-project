import { Geist, Geist_Mono } from "next/font/google";
import CartProvider from "@/context/cart-context";
import Providers from "@/app/providers";
import NavbarClient from "@/components/navbar-client";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ecommerce Academy",
  description: "Online ecommerce learning store built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Providers>
          <CartProvider>
            <NavbarClient />

            <main className="flex-1">{children}</main>
          </CartProvider>
        </Providers>
      </body>
    </html>
  );
}
