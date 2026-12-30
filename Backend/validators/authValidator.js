const { z } = require("zod");

const registerSchema = z.object({
    name: z.string().trim().min(1).max(100),

    email: z.string().trim().email()
        .transform(value => value.toLowerCase()),

    password: z.string().min(8)
        .refine(
            value => Buffer.byteLength(value, "utf8") <= 72,
            "Password exceeds bcrypt's 72-byte limit"
        ),

    profileImage: z.string().optional()
});

const loginSchema = z.object({
    email: z.string().trim().email()
        .transform(value => value.toLowerCase()),

    password: z.string().min(1)
});

module.exports = {
    registerSchema,
    loginSchema
};