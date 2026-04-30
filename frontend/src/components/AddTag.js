  import React from 'react';
  import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Alert,
    CircularProgress,
  } from '@mui/material';
  import { Add as AddIcon, Label as LabelIcon } from '@mui/icons-material';
  import { Formik, Form, Field } from 'formik';
  import * as Yup from 'yup';
  import { useMutation, useQueryClient } from '@tanstack/react-query';
  import axios from 'axios';
  import toast from 'react-hot-toast';

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, 'Tag name must be at least 2 characters')
      .max(50, 'Tag name must be less than 50 characters')
      .required('Tag name is required'),
  });

  function AddTag() {
    const queryClient = useQueryClient();

    // Add tag mutation
    const addTagMutation = useMutation({
    mutationFn: async (values) => {
      const payload = {
        ...values,
      };

      console.log('Sending payload:', payload);

      const response = await axios.post('/api/tags/', payload);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tags'] });
      toast.success('Category added successfully!');
    },
    onError: (error) => {
      toast.error('Failed to add category');
      console.error('Add tag error:', error);
    },
  });
    const initialValues = {
      name: '',
      metadata: '',
    };

    const handleSubmit = (values, { resetForm }) => {
      addTagMutation.mutate(values, {
        onSuccess: () => {
          resetForm();
        },
      });
    };

    return (
      <Box>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 4 }}>
          Add New Category
        </Typography>

        <Paper
          elevation={2}
          sx={{
            p: 4,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <LabelIcon sx={{ mr: 2, fontSize: 28 }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Create Category
            </Typography>
          </Box>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, values, handleChange, handleBlur }) => (
              <Form>
                <Field
                  as={TextField}
                  fullWidth
                  name="name"
                  label="Category Name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.name && Boolean(errors.name)}
                  helperText={touched.name && errors.name}
                  sx={{
                    mb: 3,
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
                <Field
                  as={TextField}
                  fullWidth
                  name="metadata"
                  label="Metadata"
                  value={values.metadata}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.metadata && Boolean(errors.name)}
                  helperText={touched.metadata && errors.name}
                  sx={{
                    mb: 3,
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

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={addTagMutation.isLoading}
                  startIcon={
                    addTagMutation.isLoading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <AddIcon />
                    )
                  }
                  sx={{
                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.3)',
                    },
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  {addTagMutation.isLoading ? 'Creating Category...' : 'Create Category'}
                </Button>
              </Form>
            )}
          </Formik>
        </Paper>
      </Box>
    );
  }

  export default AddTag;
