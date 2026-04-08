import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Paper, Box, Alert, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

function AddExpense({ token }) {
  const [amount, setAmount] = useState('');
  const [tag, setTag] = useState('');
  const [paidTo, setPaidTo] = useState('');
  const [tags, setTags] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      const response = await fetch('/api/tags/', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setTags(data);
      }
    } catch (err) {
      setError('Failed to fetch tags');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/expenses/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ amount: parseInt(amount), tag: parseInt(tag), paid_to: paidTo }),
      });
      if (response.ok) {
        setSuccess('Expense added!');
        setAmount('');
        setTag('');
        setPaidTo('');
      } else {
        setError('Failed to add expense');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Add Expense
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
        <TextField
          fullWidth
          label="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          margin="normal"
        />
        <FormControl fullWidth margin="normal">
          <InputLabel>Tag</InputLabel>
          <Select value={tag} onChange={(e) => setTag(e.target.value)} required>
            {tags.map(t => (
              <MenuItem key={t.id} value={t.id}>{t.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          fullWidth
          label="Paid To"
          value={paidTo}
          onChange={(e) => setPaidTo(e.target.value)}
          required
          margin="normal"
        />
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
          Add Expense
        </Button>
      </Box>
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
    </Paper>
  );
}

export default AddExpense;
