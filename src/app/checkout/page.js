import CheckoutClient from "./checkout-client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Checkout - Ecommerce Academy",
  description: "Complete your purchase at Ecommerce Academy.",
};

export default async function CheckoutPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/signin");
  }

  return <CheckoutClient />;
}
