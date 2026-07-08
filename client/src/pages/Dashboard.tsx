import { Box, Typography, Button, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import { useHabits, useDashboardStats } from '../hooks/useHabits';
import SummaryCards from '../components/SummaryCards';
import HabitCard from '../components/HabitCard';
import EmptyState from '../components/EmptyState';
import SearchFilter from '../components/SearchFilter';
import { useState } from 'react';
import { Habit } from '../types/habit.types';

const Dashboard = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<{ q?: string; category?: string; frequency?: string; sort?: string }>({});

  const { data: habits, isLoading: habitsLoading } = useHabits(filters);
  const { data: stats, isLoading: statsLoading } = useDashboardStats();

  if (habitsLoading || statsLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!habits || habits.length === 0) {
    return <EmptyState onCreateClick={() => navigate('/habits/new')} />;
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" fontWeight={700}>
          Dashboard
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/habits/new')}
        >
          New Habit
        </Button>
      </Box>

      {stats && <SummaryCards stats={stats} />}

      <Box mb={4}>
        <SearchFilter onFilterChange={setFilters} />
      </Box>

      <Typography variant="h5" fontWeight={600} mb={2}>
        Your Habits
      </Typography>

      <Box
        display="grid"
        gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }}
        gap={3}
      >
        {habits.map((habit: Habit) => (
          <HabitCard key={habit.id} habit={habit} />
        ))}
      </Box>
    </Box>
  );
};

export default Dashboard;
