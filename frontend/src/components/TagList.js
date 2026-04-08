import React, { useState, useEffect } from 'react';
import { Typography, List, ListItem, Chip, Alert } from '@mui/material';

function TagList({ token }) {
  const [tags, setTags] = useState([]);
  const [error, setError] = useState('');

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
      } else {
        setError('Failed to fetch tags');
      }
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Your Tags
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <List>
        {tags.map(tag => (
          <ListItem key={tag.id}>
            <Chip label={tag.name} color="primary" variant="outlined" />
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default TagList;
