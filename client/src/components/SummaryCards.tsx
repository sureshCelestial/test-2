import { Box, Card, CardContent, Typography } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import TimelineIcon from '@mui/icons-material/Timeline';
import { DashboardStats } from '../types/habit.types';

interface SummaryCardsProps {
  stats: DashboardStats;
}

const SummaryCards = ({ stats }: SummaryCardsProps) => {
  const cards = [
    {
      title: 'Total Habits',
      value: stats.totalHabits,
      icon: <TimelineIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      color: '#eff6ff',
    },
    {
      title: 'Completed Today',
      value: stats.completedToday,
      icon: <CheckCircleIcon sx={{ fontSize: 40, color: 'success.main' }} />,
      color: '#f0fdf4',
    },
    {
      title: 'Current Highest Streak',
      value: `${stats.currentHighestStreak} days`,
      icon: <LocalFireDepartmentIcon sx={{ fontSize: 40, color: 'warning.main' }} />,
      color: '#fffbeb',
    },
    {
      title: 'Weekly Completion',
      value: `${stats.weeklyCompletionPercentage}%`,
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: 'secondary.main' }} />,
      color: '#fdf2f8',
    },
  ];

  return (
    <Box
      display="grid"
      gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }}
      gap={3}
      mb={4}
    >
      {cards.map((card) => (
        <Card key={card.title} sx={{ bgcolor: card.color }}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {card.title}
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  {card.value}
                </Typography>
              </Box>
              {card.icon}
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default SummaryCards;
