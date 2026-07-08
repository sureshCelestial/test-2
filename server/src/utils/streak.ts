export const getToday = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const getDaysAgo = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
};

export const isScheduledForDate = (
  frequency: string,
  startDate: string,
  date: string,
  customDays?: number[] | null
): boolean => {
  const dateObj = new Date(date);
  const startObj = new Date(startDate);
  
  if (dateObj < startObj) return false;
  
  const dayOfWeek = dateObj.getDay();
  
  switch (frequency) {
    case 'daily':
      return true;
    case 'weekdays':
      return dayOfWeek >= 1 && dayOfWeek <= 5;
    case 'weekends':
      return dayOfWeek === 0 || dayOfWeek === 6;
    case 'weekly':
      return dayOfWeek === startObj.getDay();
    case 'custom':
      return customDays?.includes(dayOfWeek) || false;
    default:
      return false;
  }
};

export const calculateStreaks = (
  completions: { completionDate: Date }[],
  frequency: string,
  startDate: Date | string,
  customDays?: number[] | null
): { currentStreak: number; longestStreak: number; totalCompletions: number; completionPercentage: number } => {
  const startStr = typeof startDate === 'string' ? startDate : startDate.toISOString().split('T')[0];
  const today = getToday();
  
  const completionDates = completions.map((c) => c.completionDate.toISOString().split('T')[0]);
  const uniqueDates = [...new Set(completionDates)].sort().reverse();
  
  const totalCompletions = uniqueDates.length;
  
  if (uniqueDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, totalCompletions: 0, completionPercentage: 0 };
  }
  
  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  
  const startDateObj = new Date(startStr);
  const todayObj = new Date(today);
  const totalDays = Math.floor((todayObj.getTime() - startDateObj.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  
  let scheduledDays = 0;
  for (let i = 0; i < totalDays; i++) {
    const checkDate = getDaysAgo(totalDays - 1 - i);
    if (isScheduledForDate(frequency, startStr, checkDate, customDays)) {
      scheduledDays++;
    }
  }
  
  const completionPercentage = scheduledDays > 0 ? Math.round((totalCompletions / scheduledDays) * 100) : 0;
  
  // Calculate current streak (from today backwards)
  let checkDate = new Date(today);
  while (true) {
    const dateStr = checkDate.toISOString().split('T')[0];
    if (new Date(dateStr) < startDateObj) break;
    
    if (isScheduledForDate(frequency, startStr, dateStr, customDays)) {
      if (uniqueDates.includes(dateStr)) {
        currentStreak++;
      } else {
        break;
      }
    }
    checkDate.setDate(checkDate.getDate() - 1);
  }
  
  // Calculate longest streak
  const sortedDates = [...uniqueDates].sort();
  tempStreak = 1;
  
  for (let i = 1; i < sortedDates.length; i++) {
    const prevDate = new Date(sortedDates[i - 1]);
    const currDate = new Date(sortedDates[i]);
    const diffDays = Math.floor((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      tempStreak++;
    } else {
      if (tempStreak > longestStreak) {
        longestStreak = tempStreak;
      }
      tempStreak = 1;
    }
  }
  
  if (tempStreak > longestStreak) {
    longestStreak = tempStreak;
  }
  
  if (currentStreak > longestStreak) {
    longestStreak = currentStreak;
  }
  
  return {
    currentStreak,
    longestStreak,
    totalCompletions,
    completionPercentage,
  };
};
