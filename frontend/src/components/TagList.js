import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Chip,
  Alert,
  LinearProgress,
  Paper,
  Avatar,
} from '@mui/material';
import {
  Label as LabelIcon,
  Category as CategoryIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

function TagList() {
  // Fetch tags
  const { data: tags, isLoading, error } = useQuery({
  queryKey: ['tags'],
  queryFn: async () => {
    console.log('Fetching tags...');
    const response = await axios.get('/api/tags/');
    console.log('Tags response:', response);
    return response.data;
  },
});

  if (isLoading) {
    return (
      <Box sx={{ width: '100%', mt: 2 }}>
        <LinearProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Failed to load tags. Please try again.
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Expense Categories
      </Typography>

      {tags && tags.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <CategoryIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No categories yet
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Create your first expense category to start organizing your expenses!
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={2}>
          {tags?.map((tag, index) => (
            <Grid item xs={6} sm={4} md={3} key={tag.id}>
              <Chip
                label={tag.name}
                avatar={
                  <Avatar sx={{ bgcolor: `hsl(${index * 137.5 % 360}, 70%, 50%)` }}>
                    <LabelIcon sx={{ fontSize: 16 }} />
                  </Avatar>
                }
                sx={{
                  width: '100%',
                  height: 48,
                  fontSize: '1rem',
                  fontWeight: 500,
                  bgcolor: `hsl(${index * 137.5 % 360}, 70%, 95%)`,
                  color: `hsl(${index * 137.5 % 360}, 70%, 30%)`,
                  border: `1px solid hsl(${index * 137.5 % 360}, 70%, 80%)`,
                  '&:hover': {
                    bgcolor: `hsl(${index * 137.5 % 360}, 70%, 90%)`,
                    transform: 'scale(1.05)',
                    transition: 'all 0.2s ease-in-out',
                  },
                }}
                variant="outlined"
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default TagList;
