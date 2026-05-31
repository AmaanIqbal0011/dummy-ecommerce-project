import connectDb from "@/lib/db";
import User from "@/models/user";

export async function POST(request) {
  const { name, email, password } = await request.json();

  if (!name || !email || !password) {
    return new Response(JSON.stringify({ error: "Name, email and password are required." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  await connectDb();

  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    return new Response(JSON.stringify({ error: "A user with that email already exists." }), {
      status: 409,
      headers: { "Content-Type": "application/json" },
    });
  }

  const user = new User({
    name: name.trim(),
    email: email.toLowerCase().trim(),
  });
  user.setPassword(password);
  await user.save();

  return new Response(JSON.stringify({ message: "Account created successfully." }), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}
