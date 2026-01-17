import { connectDB } from "@/lib/db";
import User from "@/lib/userModel";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();
    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return new Response("User already exists", { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return new Response("User created", { status: 201 });
  } catch (error) {
    return new Response("Signup failed", { status: 500 });
  }
}
