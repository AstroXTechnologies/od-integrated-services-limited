'use client';
import { useState } from 'react';
import { Box, TextField, Button, MenuItem, Grid, Typography } from '@mui/material';
import { services } from '@/utils/servicesData';

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', service: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Quote Request Simulated: ' + JSON.stringify(formData));
    // Integration: Post to API route here
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
            <TextField fullWidth label="Full Name" name="name" variant="filled" required onChange={handleChange} />
        </Grid>
        <Grid item xs={12} md={6}>
            <TextField fullWidth label="Company Name" name="company" variant="filled" onChange={handleChange} />
        </Grid>
        <Grid item xs={12} md={6}>
            <TextField fullWidth label="Email Address" name="email" type="email" variant="filled" required onChange={handleChange} />
        </Grid>
        <Grid item xs={12} md={6}>
            <TextField 
                select 
                fullWidth 
                label="Service Required" 
                name="service" 
                variant="filled" 
                required
                value={formData.service}
                onChange={handleChange}
            >
                {services.map((option) => (
                    <MenuItem key={option.id} value={option.title}>
                        {option.title}
                    </MenuItem>
                ))}
            </TextField>
        </Grid>
        <Grid item xs={12}>
            <TextField 
                fullWidth 
                label="Project Details / Message" 
                name="message" 
                multiline 
                rows={4} 
                variant="filled" 
                required 
                onChange={handleChange}
            />
        </Grid>
        <Grid item xs={12}>
            <Button type="submit" variant="contained" color="primary" fullWidth size="large">
                Submit Request
            </Button>
        </Grid>
      </Grid>
    </Box>
  );
}