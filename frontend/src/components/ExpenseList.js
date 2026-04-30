import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
  Alert,
  LinearProgress,
  Grid,
  Paper,
} from '@mui/material';
import {
  Receipt as ReceiptIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

function ExpenseList() {
  const queryClient = useQueryClient();

  console.log('ExpenseList component rendered');

  // Fetch expenses
 const { data: expenses, isLoading, error } = useQuery({
  queryKey: ['expenses'],
  queryFn: async () => {
    console.log('Making API call to /api/expenses/');
    const response = await axios.get('/api/expenses/');
    console.log('API response:', response);
    return response.data;
  },
});

  console.log('ExpenseList state:', { expenses, isLoading, error });

  // Delete expense mutation
const deleteMutation = useMutation({
  mutationFn: async (expenseId) => {
    await axios.delete(`/api/expenses/${expenseId}/`);
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['expenses'] });
    toast.success('Expense deleted successfully');
  },
  onError: (error) => {
    toast.error('Failed to delete expense');
    console.error('Delete error:', error);
  },
});

  const handleDelete = (expenseId) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      deleteMutation.mutate(expenseId);
    }
  };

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
        Failed to load expenses. Please try again.
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Your Expenses
      </Typography>

      {expenses && expenses.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <ReceiptIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No expenses yet
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Start tracking your expenses by adding your first one!
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {expenses?.map((expense) => (
            <Grid item xs={12} sm={6} md={4} key={expense.id}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        mr: 2,
                        width: 40,
                        height: 40,
                      }}
                    >
                      <ReceiptIcon />
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: 'error.main' }}>
                        -${expense.amount}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(expense.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography variant="body1" sx={{ fontWeight: 500, mb: 1 }}>
                    {expense.paid_to}
                  </Typography>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                    <Chip
                      label={expense.tag_name}
                      size="small"
                      sx={{
                        bgcolor: 'secondary.light',
                        color: 'secondary.contrastText',
                      }}
                    />

                    <Box>
                      <Tooltip title="Edit">
                        <IconButton size="small" color="primary">
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(expense.id)}
                          disabled={deleteMutation.isLoading}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}

export default ExpenseList;
