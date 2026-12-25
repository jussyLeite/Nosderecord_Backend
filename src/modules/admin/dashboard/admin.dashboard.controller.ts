import type { Request, Response } from "express";

import {
  getAdminDashboardStatistics,
} from "./admin.dashboard.service.js";


export async function getAdminDashboardController(
  req: Request,
  res: Response
) {

  try {

    const statistics =
      await getAdminDashboardStatistics();

    return res.status(200).json({
      success: true,
      data: statistics,
    });

  } catch (error: unknown) {

    console.error(
      "Admin dashboard error:",
      error
    );


    return res.status(500).json({
      success: false,
      message:
        "Não foi possível carregar as estatísticas do dashboard.",});
  }

}