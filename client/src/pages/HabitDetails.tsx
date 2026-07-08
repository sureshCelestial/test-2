import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Chip,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import { useHabit, useDeleteHabit, useCompleteHabit, useUndoComplete } from '../hooks/useHabits';
import { useState } from 'react';

const HabitDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: habit, isLoading } = useHabit(id || '');
  const deleteHabit = useDeleteHabit();
  const completeHabit = useCompleteHabit();
  const undoComplete = useUndoComplete();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleDelete = async () => {
    if (id) {
      await deleteHabit.mutateAsync(id);
      navigate('/');
    }
  };

  const handleComplete = async () => {
    if (id) {
      await completeHabit.mutateAsync(id);
    }
  };

  const handleUndoComplete = async () => {
    if (id) {
      await undoComplete.mutateAsync({ id });
    }
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (!habit) {
    return (
      <Box textAlign="center" py={4}>
        <Typography variant="h6" color="text.secondary">
          Habit not found
        </Typography>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Back to Dashboard
        </Button>
      </Box>
    );
  }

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
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/')}
        sx={{ mb: 3 }}
      >
        Back to Dashboard
      </Button>

      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={4}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            {habit.name}
          </Typography>
          <Box display="flex" gap={1}>
            <Chip
              label={habit.category}
              sx={{ bgcolor: getCategoryColor(habit.category), color: 'white' }}
            />
            <Chip label={habit.frequency} variant="outlined" />
          </Box>
        </Box>
        <Box display="flex" gap={1}>
          {habit.completedToday ? (
            <Button
              variant="outlined"
              color="warning"
              startIcon={<LocalFireDepartmentIcon />}
              onClick={handleUndoComplete}
            >
              Undo Complete
            </Button>
          ) : (
            <Button
              variant="contained"
              color="success"
              startIcon={<CheckCircleIcon />}
              onClick={handleComplete}
            >
              Mark Complete
            </Button>
          )}
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/habits/${id}/edit`)}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => setDeleteDialogOpen(true)}
          >
            Delete
          </Button>
        </Box>
      </Box>

      {habit.description && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Description
            </Typography>
            <Typography variant="body1">{habit.description}</Typography>
          </CardContent>
        </Card>
      )}

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Current Streak
              </Typography>
              <Typography variant="h4" fontWeight={700} color="primary">
                {habit.currentStreak} days
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Longest Streak
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {habit.longestStreak} days
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Total Completions
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {habit.totalCompletions}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Completion Rate
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {habit.completionPercentage}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Details
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary">
                Reminder Time
              </Typography>
              <Typography variant="body1">{habit.reminderTime}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary">
                Start Date
              </Typography>
              <Typography variant="body1">{habit.startDate}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary">
                Created At
              </Typography>
              <Typography variant="body1">
                {new Date(habit.createdAt).toLocaleDateString()}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Habit</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete "{habit.name}"? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button color="error" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HabitDetails;
