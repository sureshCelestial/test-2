import { Box, Typography, Button, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

interface EmptyStateProps {
  onCreateClick: () => void;
}

const EmptyState = ({ onCreateClick }: EmptyStateProps) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="60vh"
      textAlign="center"
    >
      <Paper
        elevation={0}
        sx={{
          p: 6,
          borderRadius: 4,
          border: '2px dashed #e2e8f0',
          maxWidth: 400,
        }}
      >
        <FitnessCenterIcon sx={{ fontSize: 80, color: 'primary.light', mb: 2 }} />
        <Typography variant="h5" fontWeight={600} gutterBottom>
          Welcome to Habit Tracker
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          Start building better habits today. Track your progress, maintain streaks,
          and achieve your goals.
        </Typography>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          onClick={onCreateClick}
        >
          Create Your First Habit
        </Button>
      </Paper>
    </Box>
  );
};

export default EmptyState;
