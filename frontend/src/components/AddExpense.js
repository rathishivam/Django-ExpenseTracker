import React from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
  Grid,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

const validationSchema = Yup.object({
  amount: Yup.number()
    .positive('Amount must be positive')
    .required('Amount is required'),
  tag: Yup.string().required('Tag is required'),
  paid_to: Yup.string()
    .min(2, 'Paid to must be at least 2 characters')
    .required('Paid to is required'),
});

function AddExpense() {
  const queryClient = useQueryClient();

  // Fetch tags
  const { data: tags, isLoading: tagsLoading, error: tagsError } = useQuery({
  queryKey: ['tags'],
  queryFn: async () => {
    const response = await axios.get('/api/tags/');
    return response.data;
  },
});

  // Add expense mutation
  const addExpenseMutation = useMutation(
    {
      mutationFn: async (values) => {
        const response = await axios.post('/api/expenses/', {
          amount: parseFloat(values.amount),
          tag: Number(values.tag),
          paid_to: values.paid_to,
        });
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['expenses'] });
        toast.success('Expense added successfully!');
      },
      onError: (error) => {
        toast.error('Failed to add expense');
        console.error('Add expense error:', error);
      }
    });

  const initialValues = {
    amount: '',
    tag: '',
    paid_to: '',
  };

  const handleSubmit = (values, { resetForm }) => {
    addExpenseMutation.mutate(values, {
      onSuccess: () => {
        resetForm();
      },
    });
  };

  if (tagsError) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Failed to load tags. Please try again.
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
        Add New Expense
      </Typography>

      <Paper
        elevation={2}
        sx={{
          p: 4,
          borderRadius: 2,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        }}
      >
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, values, handleChange, handleBlur }) => (
            <Form>
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="amount"
                    label="Amount ($)"
                    type="number"
                    value={values.amount}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.amount && Boolean(errors.amount)}
                    helperText={touched.amount && errors.amount}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                        '&:hover fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.5)',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: 'white',
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: 'white',
                      },
                      '& .MuiInputBase-input': {
                        color: 'white',
                      },
                      '& .MuiFormHelperText-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={4}>
                  <FormControl
                    fullWidth
                    error={touched.tag && Boolean(errors.tag)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                        '&:hover fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.5)',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: 'white',
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: 'white',
                      },
                      '& .MuiSelect-select': {
                        color: 'white',
                      },
                    }}
                  >
                    <InputLabel>Category</InputLabel>
                    <Field
                      as={Select}
                      name="tag"
                      value={values.tag}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={tagsLoading}
                    >
                      {tags?.map((tag) => (
                        <MenuItem key={tag.id} value={tag.id}>
                          {tag.name}
                        </MenuItem>
                      ))}
                    </Field>
                    {touched.tag && errors.tag && (
                      <Typography variant="caption" color="error" sx={{ mt: 1, ml: 2 }}>
                        {errors.tag}
                      </Typography>
                    )}
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Field
                    as={TextField}
                    fullWidth
                    name="paid_to"
                    label="Paid To"
                    value={values.paid_to}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.paid_to && Boolean(errors.paid_to)}
                    helperText={touched.paid_to && errors.paid_to}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                        '& fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.3)',
                        },
                        '&:hover fieldset': {
                          borderColor: 'rgba(255, 255, 255, 0.5)',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: 'white',
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                      '& .MuiInputLabel-root.Mui-focused': {
                        color: 'white',
                      },
                      '& .MuiInputBase-input': {
                        color: 'white',
                      },
                      '& .MuiFormHelperText-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                      },
                    }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={addExpenseMutation.isLoading}
                    startIcon={
                      addExpenseMutation.isLoading ? (
                        <CircularProgress size={20} color="inherit" />
                      ) : (
                        <AddIcon />
                      )
                    }
                    sx={{
                      mt: 2,
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.3)',
                      },
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                    }}
                  >
                    {addExpenseMutation.isLoading ? 'Adding Expense...' : 'Add Expense'}
                  </Button>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </Paper>
    </Box>
  );
}

export default AddExpense;
