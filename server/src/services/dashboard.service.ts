import prisma from '../models/prisma';
import { DashboardStats } from '../types/habit.types';
import { calculateStreaks, getToday, getDaysAgo } from '../utils/streak';

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const habits = await prisma.habit.findMany({
    include: { completions: true },
  });

  const today = getToday();
  const todayDate = new Date(today);

  const totalHabits = habits.length;

  let completedToday = 0;
  let currentHighestStreak = 0;
  let longestLifetimeStreak = 0;
  let totalCompletionsAll = 0;
  let totalScheduledDays = 0;

  for (const habit of habits) {
    const stats = calculateStreaks(habit.completions, habit.frequency, habit.startDate, habit.customDays);
    
    if (habit.completions.some((c) => c.completionDate.toISOString().split('T')[0] === today)) {
      completedToday++;
    }

    if (stats.currentStreak > currentHighestStreak) {
      currentHighestStreak = stats.currentStreak;
    }
    if (stats.longestStreak > longestLifetimeStreak) {
      longestLifetimeStreak = stats.longestStreak;
    }

    totalCompletionsAll += stats.totalCompletions;
  }

  // Calculate weekly completion percentage
  const weekAgo = getDaysAgo(7);
  let weeklyScheduled = 0;
  let weeklyCompleted = 0;
  
  for (const habit of habits) {
    for (let i = 0; i < 7; i++) {
      const date = getDaysAgo(i);
      if (new Date(date) >= new Date(habit.startDate)) {
        const dateObj = new Date(date);
        const dayOfWeek = dateObj.getDay();
        
        let isScheduled = false;
        switch (habit.frequency) {
          case 'daily':
            isScheduled = true;
            break;
          case 'weekdays':
            isScheduled = dayOfWeek >= 1 && dayOfWeek <= 5;
            break;
          case 'weekends':
            isScheduled = dayOfWeek === 0 || dayOfWeek === 6;
            break;
          case 'weekly':
            isScheduled = dayOfWeek === new Date(habit.startDate).getDay();
            break;
          case 'custom':
            isScheduled = habit.customDays?.includes(dayOfWeek) || false;
            break;
        }

        if (isScheduled) {
          weeklyScheduled++;
          if (habit.completions.some((c) => c.completionDate.toISOString().split('T')[0] === date)) {
            weeklyCompleted++;
          }
        }
      }
    }
  }

  // Calculate monthly completion percentage
  let monthlyScheduled = 0;
  let monthlyCompleted = 0;
  
  for (const habit of habits) {
    for (let i = 0; i < 30; i++) {
      const date = getDaysAgo(i);
      if (new Date(date) >= new Date(habit.startDate)) {
        const dateObj = new Date(date);
        const dayOfWeek = dateObj.getDay();
        
        let isScheduled = false;
        switch (habit.frequency) {
          case 'daily':
            isScheduled = true;
            break;
          case 'weekdays':
            isScheduled = dayOfWeek >= 1 && dayOfWeek <= 5;
            break;
          case 'weekends':
            isScheduled = dayOfWeek === 0 || dayOfWeek === 6;
            break;
          case 'weekly':
            isScheduled = dayOfWeek === new Date(habit.startDate).getDay();
            break;
          case 'custom':
            isScheduled = habit.customDays?.includes(dayOfWeek) || false;
            break;
        }

        if (isScheduled) {
          monthlyScheduled++;
          if (habit.completions.some((c) => c.completionDate.toISOString().split('T')[0] === date)) {
            monthlyCompleted++;
          }
        }
      }
    }
  }

  return {
    totalHabits,
    activeHabits: totalHabits,
    completedToday,
    pendingHabits: totalHabits - completedToday,
    overallCompletionPercentage: totalScheduledDays > 0 ? Math.round((totalCompletionsAll / totalScheduledDays) * 100) : 0,
    currentHighestStreak,
    longestLifetimeStreak,
    weeklyCompletionPercentage: weeklyScheduled > 0 ? Math.round((weeklyCompleted / weeklyScheduled) * 100) : 0,
    monthlyCompletionPercentage: monthlyScheduled > 0 ? Math.round((monthlyCompleted / monthlyScheduled) * 100) : 0,
  };
};
