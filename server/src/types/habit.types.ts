export interface Habit {
  id: string;
  name: string;
  description: string | null;
  category: string;
  frequency: 'daily' | 'weekdays' | 'weekends' | 'weekly' | 'custom';
  customDays: number[] | null;
  reminderTime: string;
  startDate: string;
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionPercentage: number;
  completedToday: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HabitInput {
  name: string;
  description?: string;
  category: string;
  frequency: 'daily' | 'weekdays' | 'weekends' | 'weekly' | 'custom';
  customDays?: number[];
  reminderTime: string;
  startDate: string;
}

export interface HabitQuery {
  q?: string;
  category?: string;
  frequency?: string;
  sort?: 'name' | 'streak' | 'completion' | 'recent';
}

export interface DashboardStats {
  totalHabits: number;
  activeHabits: number;
  completedToday: number;
  pendingHabits: number;
  overallCompletionPercentage: number;
  currentHighestStreak: number;
  longestLifetimeStreak: number;
  weeklyCompletionPercentage: number;
  monthlyCompletionPercentage: number;
}

export interface AppError extends Error {
  statusCode: number;
  code: string;
  details?: Record<string, string[]>;
}
