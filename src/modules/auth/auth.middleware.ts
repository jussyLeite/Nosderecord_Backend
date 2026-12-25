import jwt, { 
  type JwtPayload 
} from "jsonwebtoken";

import type {
  Request,
  Response,
  NextFunction,
} from "express";

interface AuthPayload extends JwtPayload {
  sub: string;
  role: string;
}

export function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Token missing",
    });
  }

  const token = authHeader.replace(
    "Bearer ",
    ""
  );

  try {
   const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET!
) as AuthPayload;

req.user = {
  sub: decoded.sub,
  role: decoded.role,
};

    next();

  } catch {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}
