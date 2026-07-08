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

export interface ApiResponse<T> {
  data: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}
