import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  Receipt as ReceiptIcon,
  TrendingUp as TrendingUpIcon,
  Category as CategoryIcon,
  AccountBalanceWallet as WalletIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const DashboardHome = () => {
  console.log('DashboardHome component rendered');

  // Fetch dashboard statistics
  const { data: stats, isLoading } = useQuery('dashboard-stats', async () => {
    console.log('Making API calls for dashboard stats');
    const [expensesRes, tagsRes] = await Promise.all([
      axios.get('/api/expenses/'),
      axios.get('/api/tags/'),
    ]);

    console.log('Expenses API response:', expensesRes);
    console.log('Tags API response:', tagsRes);

    const expenses = expensesRes.data;
    const tags = tagsRes.data;

    // Calculate statistics
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const thisMonthExpenses = expenses
      .filter(expense => {
        const expenseDate = new Date(expense.date);
        const now = new Date();
        return expenseDate.getMonth() === now.getMonth() &&
               expenseDate.getFullYear() === now.getFullYear();
      })
      .reduce((sum, expense) => sum + expense.amount, 0);

    const lastMonthExpenses = expenses
      .filter(expense => {
        const expenseDate = new Date(expense.date);
        const now = new Date();
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1);
        return expenseDate.getMonth() === lastMonth.getMonth() &&
               expenseDate.getFullYear() === lastMonth.getFullYear();
      })
      .reduce((sum, expense) => sum + expense.amount, 0);

    const monthlyChange = lastMonthExpenses > 0
      ? ((thisMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
      : 0;

    return {
      totalExpenses,
      thisMonthExpenses,
      monthlyChange,
      totalTags: tags.length,
      recentExpenses: expenses.slice(0, 5),
    };
  });

  const statCards = [
    {
      title: 'Total Expenses',
      value: stats ? `$${stats.totalExpenses.toLocaleString()}` : '$0',
      icon: <WalletIcon />,
      color: 'primary.main',
      bgColor: 'primary.light',
    },
    {
      title: 'This Month',
      value: stats ? `$${stats.thisMonthExpenses.toLocaleString()}` : '$0',
      icon: <ReceiptIcon />,
      color: 'success.main',
      bgColor: 'success.light',
    },
    {
      title: 'Monthly Change',
      value: stats ? `${stats.monthlyChange >= 0 ? '+' : ''}${stats.monthlyChange.toFixed(1)}%` : '0%',
      icon: <TrendingUpIcon />,
      color: stats?.monthlyChange >= 0 ? 'error.main' : 'success.main',
      bgColor: stats?.monthlyChange >= 0 ? 'error.light' : 'success.light',
    },
    {
      title: 'Tags',
      value: stats ? stats.totalTags : '0',
      icon: <CategoryIcon />,
      color: 'warning.main',
      bgColor: 'warning.light',
    },
  ];

  if (isLoading) {
    return (
      <Box sx={{ width: '100%', mt: 2 }}>
        <LinearProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Dashboard Overview
      </Typography>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                height: '100%',
                background: `linear-gradient(135deg, ${card.bgColor} 0%, ${card.bgColor}80 100%)`,
                border: '1px solid',
                borderColor: card.color,
                transition: 'transform 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: card.color,
                      mr: 2,
                      width: 48,
                      height: 48,
                    }}
                  >
                    {card.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                      {card.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.title}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Expenses */}
      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
            Recent Expenses
          </Typography>

          {stats?.recentExpenses?.length > 0 ? (
            <Box>
              {stats.recentExpenses.map((expense, index) => (
                <Box
                  key={expense.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    py: 2,
                    borderBottom: index < stats.recentExpenses.length - 1 ? '1px solid' : 'none',
                    borderColor: 'divider',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ bgcolor: 'primary.main', mr: 2, width: 32, height: 32 }}>
                      <ReceiptIcon sx={{ fontSize: 16 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {expense.paid_to}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(expense.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: 'error.main' }}>
                      -${expense.amount}
                    </Typography>
                    <Chip
                      label={expense.tag_name}
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                </Box>
              ))}
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body1" color="text.secondary">
                No expenses yet. Start by adding your first expense!
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
            Quick Actions
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 2,
                  },
                }}
                onClick={() => window.location.href = '/dashboard/add-expense'}
              >
                <Avatar sx={{ bgcolor: 'primary.main', mx: 'auto', mb: 1 }}>
                  <ReceiptIcon />
                </Avatar>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  Add Expense
                </Typography>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card
                sx={{
                  p: 2,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 2,
                  },
                }}
                onClick={() => window.location.href = '/dashboard/add-tag'}
              >
                <Avatar sx={{ bgcolor: 'secondary.main', mx: 'auto', mb: 1 }}>
                  <CategoryIcon />
                </Avatar>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  Add Tag
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DashboardHome;