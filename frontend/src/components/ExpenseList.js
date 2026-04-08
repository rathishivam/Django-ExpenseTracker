import React, { useState, useEffect } from 'react';
import { Card, CardContent, Typography, List, ListItem, Alert } from '@mui/material';

function ExpenseList({ token }) {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await fetch('/api/expenses/', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setExpenses(data);
      } else {
        setError('Failed to fetch expenses');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Your Expenses
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <List>
        {expenses.map(expense => (
          <ListItem key={expense.id} sx={{ mb: 2 }}>
            <Card sx={{ width: '100%' }}>
              <CardContent>
                <Typography variant="h6">
                  Amount: ${expense.amount}
                </Typography>
                <Typography color="textSecondary">
                  Tag: {expense.tag_name}
                </Typography>
                <Typography color="textSecondary">
                  Paid To: {expense.paid_to}
                </Typography>
                <Typography color="textSecondary">
                  Date: {new Date(expense.date).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default ExpenseList;
