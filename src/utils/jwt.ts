import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET!;

export function generateToken(
  userId: string,
  role: string
) {
  return jwt.sign(
    {
      sub: userId,
      role,
    },
    JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
}