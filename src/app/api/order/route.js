import connectDb from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Order from "@/models/order";
import User from "@/models/user";

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.id) {
    return new Response(JSON.stringify({ error: "Unauthorized. Please sign in again." }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const body = await request.json();

  const {
    customer,
    items,
    subtotal,
    shipping,
    total,
  } = body;

  if (
    !customer?.name ||
    !customer?.email ||
    !customer?.address ||
    !customer?.city ||
    !customer?.postalCode ||
    !customer?.country ||
    !items?.length
  ) {
    return new Response(JSON.stringify({ error: "Missing required order data." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    await connectDb();

    const order = await Order.create({
      user: session.user.id,
      customer,
      items,
      subtotal,
      shipping,
      total,
    });

    return new Response(JSON.stringify({
      message: "Order created successfully.",
      orderId: order._id.toString(),
    }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Order creation error:", error);
    return new Response(JSON.stringify({ error: "Failed to place order. Please try again." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
