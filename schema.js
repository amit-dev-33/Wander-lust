const { z } = require("zod");

const reviewSchema = z.object({
  comment: z
    .string()
    .min(1, "Comment is required")
    .max(500, "Comment cannot exceed 50 characters"),

  rating: z.coerce
    .number()
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5"),
});

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

module.exports = { reviewSchema, loginSchema };
