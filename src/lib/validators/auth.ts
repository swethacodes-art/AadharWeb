import { z } from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters")
      .max(80, "Full name must be under 80 characters"),
    email: z.string().trim().toLowerCase().email("Enter a valid email address"),
    phone: z
      .string()
      .trim()
      .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/\d/, "Password must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const savedPassengerSchema = z.object({
  fullName: z.string().trim().min(2, "Passenger name is required").max(80),
  age: z.coerce.number().int().min(1, "Age must be at least 1").max(120, "Invalid age"),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  berthPreference: z
    .enum([
      "NO_PREFERENCE",
      "LOWER",
      "MIDDLE",
      "UPPER",
      "SIDE_LOWER",
      "SIDE_UPPER",
    ])
    .default("NO_PREFERENCE"),
});
