import { Request, Response } from 'express';
import * as completionService from '../services/completion.service';
import { asyncHandler } from '../middleware/errorHandler';

export const completeHabit = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const completion = await completionService.completeHabit(id);
  res.status(201).json({ completion });
});

export const undoCompletion = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { date } = req.query;
  const result = await completionService.undoCompletion(id, date as string);
  res.json(result);
});
