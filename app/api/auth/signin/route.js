import { connectDB } from "@/lib/db";
import User from "@/lib/userModel";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return new Response("User not found", { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return new Response("Invalid credentials", { status: 401 });
    }

    return new Response("Login successful", { status: 200 });
  } catch (error) {
    return new Response("Login failed", { status: 500 });
  }
}
