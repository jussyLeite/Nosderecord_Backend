import type { Request, Response } from "express";
import { register, getAllUsers,login } from "./auth.service.js";


export async function loginController(
  req: Request,
  res: Response
) {
  try {
    const { email, password } =
      req.body;

    const result =
      await login(
        email,
        password
      );

    return res.status(200).json({
      success: true,
      data: result,
    });
    
  } catch (error: any) {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
}

export async function findAllUsers(
  req: Request,
  res: Response
) {
  try {
    const users = await getAllUsers();

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function registerController(
  req: Request,
  res: Response
) {
  try {
    const user = await register(req.body);

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}