import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { user, role } from "../models/index.js";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

export const register = async ({ name, email, password }) => {
  // Check if user exists
  const existingUser = await user.findOne({ where: { email } });
  if (existingUser) throw new Error("Email already in use");

  // Find 'user' role
  const userRole = await role.findOne({ where: { name: "user" } });
  if (!userRole) throw new Error("User role not found");

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const newUser = await user.create({
    name,
    email,
    password: hashedPassword,
    roleId: userRole.id,
  });

  // Return user without password
  const { password: _, ...userData } = newUser.toJSON();
  return userData;
};

export const login = async ({ email, password }) => {
  const existingUser = await user.findOne({
    where: { email },
    include: role,
  });
  if (!existingUser) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(password, existingUser.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: existingUser.id, role: existingUser.Role.name },
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  return { token };
};
