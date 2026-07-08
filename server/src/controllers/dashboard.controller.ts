import { Request, Response } from 'express';
import * as dashboardService from '../services/dashboard.service';
import { asyncHandler } from '../middleware/errorHandler';

export const getDashboardStats = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const stats = await dashboardService.getDashboardStats();
  res.json({ stats });
});
