import prisma from '../models/prisma';
import { createAppError } from '../middleware/errorHandler';
import { getToday } from '../utils/streak';

export const completeHabit = async (habitId: string) => {
  const habit = await prisma.habit.findUnique({ where: { id: habitId } });
  if (!habit) {
    throw createAppError(404, 'NOT_FOUND', 'Habit not found');
  }

  const today = getToday();
  const todayDate = new Date(today);

  const existingCompletion = await prisma.habitCompletion.findUnique({
    where: {
      habitId_completionDate: {
        habitId,
        completionDate: todayDate,
      },
    },
  });

  if (existingCompletion) {
    throw createAppError(409, 'CONFLICT', 'Habit already completed today');
  }

  const completion = await prisma.habitCompletion.create({
    data: {
      habitId,
      completionDate: todayDate,
    },
  });

  return completion;
};

export const undoCompletion = async (habitId: string, date?: string) => {
  const habit = await prisma.habit.findUnique({ where: { id: habitId } });
  if (!habit) {
    throw createAppError(404, 'NOT_FOUND', 'Habit not found');
  }

  const completionDate = date ? new Date(date) : new Date(getToday());

  const completion = await prisma.habitCompletion.findUnique({
    where: {
      habitId_completionDate: {
        habitId,
        completionDate,
      },
    },
  });

  if (!completion) {
    throw createAppError(404, 'NOT_FOUND', 'Completion not found for this date');
  }

  await prisma.habitCompletion.delete({
    where: {
      habitId_completionDate: {
        habitId,
        completionDate,
      },
    },
  });

  return { success: true };
};
