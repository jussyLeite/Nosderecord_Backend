import type { JwtPayload } from "jsonwebtoken";

interface AuthPayload extends JwtPayload {
  sub: string;
  role: string;
}