import { useState } from 'react';
import { Box, TextField, MenuItem, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface SearchFilterProps {
  onFilterChange: (filters: { q?: string; category?: string; frequency?: string; sort?: string }) => void;
}

const categories = [
  { value: '', label: 'All Categories' },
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
  { value: '', label: 'All Frequencies' },
  { value: 'daily', label: 'Daily' },
  { value: 'weekdays', label: 'Weekdays' },
  { value: 'weekends', label: 'Weekends' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'custom', label: 'Custom' },
];

const sortOptions = [
  { value: '', label: 'Default' },
  { value: 'name', label: 'Name' },
  { value: 'streak', label: 'Streak' },
  { value: 'completion', label: 'Completion' },
  { value: 'recent', label: 'Recently Added' },
];

const SearchFilter = ({ onFilterChange }: SearchFilterProps) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [frequency, setFrequency] = useState('');
  const [sort, setSort] = useState('');

  const handleSearch = () => {
    onFilterChange({
      q: search || undefined,
      category: category || undefined,
      frequency: frequency || undefined,
      sort: sort || undefined,
    });
  };

  const handleReset = () => {
    setSearch('');
    setCategory('');
    setFrequency('');
    setSort('');
    onFilterChange({});
  };

  return (
    <Box display="flex" gap={2} flexWrap="wrap" alignItems="center">
      <TextField
        size="small"
        placeholder="Search habits..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        InputProps={{
          startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
        }}
        sx={{ minWidth: 200 }}
      />
      <TextField
        size="small"
        select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        sx={{ minWidth: 150 }}
      >
        {categories.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        size="small"
        select
        value={frequency}
        onChange={(e) => setFrequency(e.target.value)}
        sx={{ minWidth: 150 }}
      >
        {frequencies.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        size="small"
        select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        sx={{ minWidth: 150 }}
      >
        {sortOptions.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <Button variant="contained" onClick={handleSearch}>
        Search
      </Button>
      <Button variant="outlined" onClick={handleReset}>
        Reset
      </Button>
    </Box>
  );
};

export default SearchFilter;
