import prisma from '../models/prisma';
import { Habit, HabitInput, HabitQuery } from '../types/habit.types';
import { createAppError } from '../middleware/errorHandler';
import { calculateStreaks, isScheduledForDate, getToday } from '../utils/streak';

export const getAllHabits = async (query: HabitQuery): Promise<Habit[]> => {
  const where: any = {};

  if (query.q) {
    where.name = { contains: query.q, mode: 'insensitive' };
  }
  if (query.category) {
    where.category = query.category;
  }
  if (query.frequency) {
    where.frequency = query.frequency;
  }

  const orderBy: any = {};
  if (query.sort) {
    switch (query.sort) {
      case 'name':
        orderBy.name = 'asc';
        break;
      case 'recent':
        orderBy.createdAt = 'desc';
        break;
      default:
        orderBy.createdAt = 'asc';
    }
  } else {
    orderBy.createdAt = 'asc';
  }

  const habits = await prisma.habit.findMany({
    where,
    orderBy,
    include: {
      completions: true,
    },
  });

  const today = getToday();

  return Promise.all(
    habits.map(async (habit) => {
      const stats = calculateStreaks(habit.completions, habit.frequency, habit.startDate, habit.customDays);
      const completedToday = habit.completions.some(
        (c) => c.completionDate.toISOString().split('T')[0] === today
      );

      return {
        id: habit.id,
        name: habit.name,
        description: habit.description,
        category: habit.category,
        frequency: habit.frequency as Habit['frequency'],
        customDays: habit.customDays,
        reminderTime: habit.reminderTime,
        startDate: habit.startDate.toISOString().split('T')[0],
        ...stats,
        completedToday,
        createdAt: habit.createdAt.toISOString(),
        updatedAt: habit.updatedAt.toISOString(),
      };
    })
  );
};

export const getHabitById = async (id: string): Promise<Habit> => {
  const habit = await prisma.habit.findUnique({
    where: { id },
    include: { completions: true },
  });

  if (!habit) {
    throw createAppError(404, 'NOT_FOUND', 'Habit not found');
  }

  const today = getToday();
  const stats = calculateStreaks(habit.completions, habit.frequency, habit.startDate, habit.customDays);
  const completedToday = habit.completions.some(
    (c) => c.completionDate.toISOString().split('T')[0] === today
  );

  return {
    id: habit.id,
    name: habit.name,
    description: habit.description,
    category: habit.category,
    frequency: habit.frequency as Habit['frequency'],
    customDays: habit.customDays,
    reminderTime: habit.reminderTime,
    startDate: habit.startDate.toISOString().split('T')[0],
    ...stats,
    completedToday,
    createdAt: habit.createdAt.toISOString(),
    updatedAt: habit.updatedAt.toISOString(),
  };
};

export const createHabit = async (input: HabitInput): Promise<Habit> => {
  const habit = await prisma.habit.create({
    data: {
      name: input.name,
      description: input.description,
      category: input.category,
      frequency: input.frequency,
      customDays: input.customDays || [],
      reminderTime: input.reminderTime,
      startDate: new Date(input.startDate),
    },
    include: { completions: true },
  });

  const stats = calculateStreaks(habit.completions, habit.frequency, habit.startDate, habit.customDays);

  return {
    id: habit.id,
    name: habit.name,
    description: habit.description,
    category: habit.category,
    frequency: habit.frequency as Habit['frequency'],
    customDays: habit.customDays,
    reminderTime: habit.reminderTime,
    startDate: habit.startDate.toISOString().split('T')[0],
    ...stats,
    completedToday: false,
    createdAt: habit.createdAt.toISOString(),
    updatedAt: habit.updatedAt.toISOString(),
  };
};

export const updateHabit = async (id: string, input: Partial<HabitInput>): Promise<Habit> => {
  const existing = await prisma.habit.findUnique({ where: { id } });
  if (!existing) {
    throw createAppError(404, 'NOT_FOUND', 'Habit not found');
  }

  const habit = await prisma.habit.update({
    where: { id },
    data: {
      ...(input.name && { name: input.name }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.category && { category: input.category }),
      ...(input.frequency && { frequency: input.frequency }),
      ...(input.customDays && { customDays: input.customDays }),
      ...(input.reminderTime && { reminderTime: input.reminderTime }),
      ...(input.startDate && { startDate: new Date(input.startDate) }),
    },
    include: { completions: true },
  });

  const today = getToday();
  const stats = calculateStreaks(habit.completions, habit.frequency, habit.startDate, habit.customDays);
  const completedToday = habit.completions.some(
    (c) => c.completionDate.toISOString().split('T')[0] === today
  );

  return {
    id: habit.id,
    name: habit.name,
    description: habit.description,
    category: habit.category,
    frequency: habit.frequency as Habit['frequency'],
    customDays: habit.customDays,
    reminderTime: habit.reminderTime,
    startDate: habit.startDate.toISOString().split('T')[0],
    ...stats,
    completedToday,
    createdAt: habit.createdAt.toISOString(),
    updatedAt: habit.updatedAt.toISOString(),
  };
};

export const deleteHabit = async (id: string): Promise<void> => {
  const existing = await prisma.habit.findUnique({ where: { id } });
  if (!existing) {
    throw createAppError(404, 'NOT_FOUND', 'Habit not found');
  }

  await prisma.habit.delete({ where: { id } });
};
