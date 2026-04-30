import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box, Typography } from '@mui/material';

// Dashboard components
import DashboardHome from './DashboardHome';
import ExpenseList from '../ExpenseList';
import AddExpense from '../AddExpense';
import TagList from '../TagList';
import AddTag from '../AddTag';

const Dashboard = () => {
  return (
    <Box>
      <Routes>
        <Route path="/" element={<DashboardHome />} />
        <Route path="/expenses" element={<ExpenseList />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/tags" element={<TagList />} />
        <Route path="/add-tag" element={<AddTag />} />
        <Route
          path="*"
          element={
            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Typography variant="h4" color="text.secondary">
                Page not found
              </Typography>
            </Box>
          }
        />
      </Routes>
    </Box>
  );
};

export default Dashboard;