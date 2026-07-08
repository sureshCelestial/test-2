import { Habit, HabitInput, DashboardStats } from '../types/habit.types';

const API_BASE = '/api';

export const habitService = {
  async getAll(query?: { q?: string; category?: string; frequency?: string; sort?: string }): Promise<Habit[]> {
    const params = new URLSearchParams();
    if (query?.q) params.append('q', query.q);
    if (query?.category) params.append('category', query.category);
    if (query?.frequency) params.append('frequency', query.frequency);
    if (query?.sort) params.append('sort', query.sort);

    const response = await fetch(`${API_BASE}/habits?${params.toString()}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to fetch habits');
    }
    const data = await response.json();
    return data.habits;
  },

  async getById(id: string): Promise<Habit> {
    const response = await fetch(`${API_BASE}/habits/${id}`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to fetch habit');
    }
    const data = await response.json();
    return data.habit;
  },

  async create(input: HabitInput): Promise<Habit> {
    const response = await fetch(`${API_BASE}/habits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to create habit');
    }
    const data = await response.json();
    return data.habit;
  },

  async update(id: string, input: Partial<HabitInput>): Promise<Habit> {
    const response = await fetch(`${API_BASE}/habits/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to update habit');
    }
    const data = await response.json();
    return data.habit;
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/habits/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to delete habit');
    }
  },

  async complete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/habits/${id}/complete`, {
      method: 'POST',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to complete habit');
    }
  },

  async undoComplete(id: string, date?: string): Promise<void> {
    const params = date ? `?date=${date}` : '';
    const response = await fetch(`${API_BASE}/habits/${id}/complete${params}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to undo completion');
    }
  },
};

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    const response = await fetch(`${API_BASE}/dashboard`);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to fetch dashboard stats');
    }
    const data = await response.json();
    return data.stats;
  },
};
