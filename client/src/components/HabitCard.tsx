import { Card, CardContent, CardActions, Typography, Button, Box, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import { Habit } from '../types/habit.types';
import { useCompleteHabit } from '../hooks/useHabits';

interface HabitCardProps {
  habit: Habit;
}

const HabitCard = ({ habit }: HabitCardProps) => {
  const navigate = useNavigate();
  const completeHabit = useCompleteHabit();

  const handleComplete = async () => {
    try {
      await completeHabit.mutateAsync(habit.id);
    } catch (error) {
      console.error('Failed to complete habit:', error);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      health: '#22c55e',
      fitness: '#ef4444',
      reading: '#3b82f6',
      learning: '#8b5cf6',
      meditation: '#06b6d4',
      productivity: '#f59e0b',
      finance: '#10b981',
      personal: '#ec4899',
    };
    return colors[category] || '#6b7280';
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            {habit.name}
          </Typography>
          {habit.completedToday ? (
            <CheckCircleIcon color="success" />
          ) : (
            <LocalFireDepartmentIcon color="warning" />
          )}
        </Box>

        {habit.description && (
          <Typography variant="body2" color="text.secondary" mb={2}>
            {habit.description}
          </Typography>
        )}

        <Box display="flex" gap={1} mb={2} flexWrap="wrap">
          <Chip
            label={habit.category}
            size="small"
            sx={{ bgcolor: getCategoryColor(habit.category), color: 'white' }}
          />
          <Chip label={habit.frequency} size="small" variant="outlined" />
        </Box>

        <Box display="flex" gap={3}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Current Streak
            </Typography>
            <Typography variant="h6" fontWeight={600} color="primary">
              {habit.currentStreak} days
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Longest Streak
            </Typography>
            <Typography variant="h6" fontWeight={600}>
              {habit.longestStreak} days
            </Typography>
          </Box>
        </Box>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          size="small"
          variant="contained"
          onClick={handleComplete}
          disabled={habit.completedToday || completeHabit.isPending}
        >
          {habit.completedToday ? 'Completed' : 'Complete'}
        </Button>
        <Button size="small" onClick={() => navigate(`/habits/${habit.id}`)}>
          Details
        </Button>
        <Button size="small" onClick={() => navigate(`/habits/${habit.id}/edit`)}>
          Edit
        </Button>
      </CardActions>
    </Card>
  );
};

export default HabitCard;
