import React, { useState } from 'react';
import { Drawer, List, ListItem, ListItemText, ListItemButton, Box, Typography, Button } from '@mui/material';
import ExpenseList from './ExpenseList';
import AddExpense from './AddExpense';
import TagList from './TagList';
import AddTag from './AddTag';

function Dashboard({ token, onLogout }) {
  const [activeTab, setActiveTab] = useState('expenses');

  const menuItems = [
    { text: 'Expenses', key: 'expenses' },
    { text: 'Add Expense', key: 'add-expense' },
    { text: 'Tags', key: 'tags' },
    { text: 'Add Tag', key: 'add-tag' },
  ];

  return (
    <Box sx={{ display: 'flex', mt: 4 }}>
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
          },
        }}
      >
        <Typography variant="h6" sx={{ p: 2 }}>
          Menu
        </Typography>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.key} disablePadding>
              <ListItemButton onClick={() => setActiveTab(item.key)}>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding>
            <ListItemButton onClick={onLogout}>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {activeTab === 'expenses' && <ExpenseList token={token} />}
        {activeTab === 'add-expense' && <AddExpense token={token} />}
        {activeTab === 'tags' && <TagList token={token} />}
        {activeTab === 'add-tag' && <AddTag token={token} />}
      </Box>
    </Box>
  );
}

export default Dashboard;
