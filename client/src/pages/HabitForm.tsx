import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormControlLabel,
  Checkbox,
  FormGroup,
  Paper,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useCreateHabit, useUpdateHabit, useHabit } from '../hooks/useHabits';

const categories = [
  { value: 'health', label: 'Health' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'reading', label: 'Reading' },
  { value: 'learning', label: 'Learning' },
  { value: 'meditation', label: 'Meditation' },
  { value: 'productivity', label: 'Productivity' },
  { value: 'finance', label: 'Finance' },
  { value: 'personal', label: 'Personal' },
];

const frequencies = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekdays', label: 'Weekdays' },
  { value: 'weekends', label: 'Weekends' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'custom', label: 'Custom Days' },
];

const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const HabitForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const { data: existingHabit, isLoading: habitLoading } = useHabit(id || '');
  const createHabit = useCreateHabit();
  const updateHabit = useUpdateHabit();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'health',
    frequency: 'daily',
    customDays: [] as number[],
    reminderTime: '09:00',
    startDate: new Date().toISOString().split('T')[0],
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (existingHabit && isEdit) {
      setFormData({
        name: existingHabit.name,
        description: existingHabit.description || '',
        category: existingHabit.category,
        frequency: existingHabit.frequency,
        customDays: existingHabit.customDays || [],
        reminderTime: existingHabit.reminderTime,
        startDate: existingHabit.startDate,
      });
    }
  }, [existingHabit, isEdit]);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCustomDayToggle = (day: number) => {
    setFormData((prev) => ({
      ...prev,
      customDays: prev.customDays.includes(day)
        ? prev.customDays.filter((d) => d !== day)
        : [...prev.customDays, day],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('Habit name is required');
      return;
    }

    if (formData.frequency === 'custom' && formData.customDays.length === 0) {
      setError('Please select at least one day for custom frequency');
      return;
    }

    try {
      if (isEdit && id) {
        await updateHabit.mutateAsync({ id, input: formData });
      } else {
        await createHabit.mutateAsync(formData);
      }
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to save habit');
    }
  };

  if (habitLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box maxWidth={600} mx="auto">
      <Typography variant="h4" fontWeight={700} mb={4}>
        {isEdit ? 'Edit Habit' : 'Create New Habit'}
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 4 }}>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Habit Name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
            inputProps={{ maxLength: 100 }}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label="Description (optional)"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            multiline
            rows={2}
            sx={{ mb: 3 }}
          />

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Category</InputLabel>
            <Select
              value={formData.category}
              label="Category"
              onChange={(e) => handleChange('category', e.target.value)}
            >
              {categories.map((cat) => (
                <MenuItem key={cat.value} value={cat.value}>
                  {cat.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Frequency</InputLabel>
            <Select
              value={formData.frequency}
              label="Frequency"
              onChange={(e) => handleChange('frequency', e.target.value)}
            >
              {frequencies.map((freq) => (
                <MenuItem key={freq.value} value={freq.value}>
                  {freq.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {formData.frequency === 'custom' && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                Select Days
              </Typography>
              <FormGroup row>
                {dayNames.map((day, index) => (
                  <FormControlLabel
                    key={index}
                    control={
                      <Checkbox
                        checked={formData.customDays.includes(index)}
                        onChange={() => handleCustomDayToggle(index)}
                      />
                    }
                    label={day}
                  />
                ))}
              </FormGroup>
            </Box>
          )}

          <TextField
            fullWidth
            label="Reminder Time"
            type="time"
            value={formData.reminderTime}
            onChange={(e) => handleChange('reminderTime', e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 3 }}
          />

          <TextField
            fullWidth
            label="Start Date"
            type="date"
            value={formData.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 4 }}
          />

          <Box display="flex" gap={2} justifyContent="flex-end">
            <Button variant="outlined" onClick={() => navigate('/')}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={createHabit.isPending || updateHabit.isPending}
            >
              {createHabit.isPending || updateHabit.isPending ? (
                <CircularProgress size={24} />
              ) : isEdit ? (
                'Update Habit'
              ) : (
                'Create Habit'
              )}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default HabitForm;
