import { Request, Response } from 'express';
import * as habitService from '../services/habit.service';
import { asyncHandler } from '../middleware/errorHandler';

export const getAllHabits = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { q, category, frequency, sort } = req.query;
  const habits = await habitService.getAllHabits({
    q: q as string,
    category: category as string,
    frequency: frequency as string,
    sort: sort as any,
  });
  res.json({ habits });
});

export const getHabitById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const habit = await habitService.getHabitById(id);
  res.json({ habit });
});

export const createHabit = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const habit = await habitService.createHabit(req.body);
  res.status(201).json({ habit });
});

export const updateHabit = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const habit = await habitService.updateHabit(id, req.body);
  res.json({ habit });
});

export const deleteHabit = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  await habitService.deleteHabit(id);
  res.json({ success: true });
});
