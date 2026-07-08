import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { habitService, dashboardService } from '../services/habit.service';
import { HabitInput } from '../types/habit.types';

export const useHabits = (query?: { q?: string; category?: string; frequency?: string; sort?: string }) => {
  return useQuery({
    queryKey: ['habits', query],
    queryFn: () => habitService.getAll(query),
  });
};

export const useHabit = (id: string) => {
  return useQuery({
    queryKey: ['habit', id],
    queryFn: () => habitService.getById(id),
    enabled: !!id,
  });
};

export const useCreateHabit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: HabitInput) => habitService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });
};

export const useUpdateHabit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<HabitInput> }) =>
      habitService.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });
};

export const useDeleteHabit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => habitService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });
};

export const useCompleteHabit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => habitService.complete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });
};

export const useUndoComplete = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, date }: { id: string; date?: string }) => habitService.undoComplete(id, date),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
    },
  });
};

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => dashboardService.getStats(),
  });
};
