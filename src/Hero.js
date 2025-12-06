// src/components/Hero.jsx
import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import './App.css';

export default function Hero() {
  return (
    <Box className="hero-banner">
      <Box className="hero-text">
        <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
          Enjoy Your Healthy <br /> & Delicious Food
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          We serve the best meals made from fresh ingredients
        </Typography>
        <Button variant="contained" color="error" sx={{ mr: 2 }}>Order Now</Button>
        <Button variant="outlined">Learn More</Button>
      </Box>
      <Box className="hero-image">
        <img src="https://i.imgur.com/QrKbj7K.png" alt="Delicious Food" />
      </Box>
    </Box>
  );
}
