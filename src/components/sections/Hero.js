'use client';
import { useRef } from 'react';
import { Box, Typography, Button, Container, Stack } from '@mui/material';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import CorporateScene from '../3d/CorporateScene';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Hero() {
  const containerRef = useRef();
  const textRef = useRef();
  const buttonsRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from(textRef.current.children, {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
    })
    .from(buttonsRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, "-=0.5");

  }, { scope: containerRef });

  return (
    <Box 
      ref={containerRef}
      sx={{ 
        position: 'relative', 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        overflow: 'hidden' 
      }}
    >
      <CorporateScene />
      
      <Container maxWidth="lg">
        <Box 
          sx={{ 
            maxWidth: '800px', 
            zIndex: 10, 
            position: 'relative',
            background: 'linear-gradient(90deg, rgba(10,25,41,0.8) 0%, rgba(10,25,41,0) 100%)', // Text readability
            p: 4,
            borderRadius: 2
          }}
        >
          <Box ref={textRef}>
            <Typography variant="h6" color="primary" sx={{ letterSpacing: 4, mb: 2, textTransform: 'uppercase' }}>
              OD Integrated Services Limited
            </Typography>
            <Typography variant="h1" sx={{ mb: 2, lineHeight: 1.1 }}>
              Operational Excellence, <br /> 
              <span style={{ color: '#b2bac2', fontStyle: 'italic' }}>Delivered.</span>
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ mb: 4, fontWeight: 300, maxWidth: '600px' }}>
              Integrated solutions across logistics, construction, facility management, and environmental services.
            </Typography>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} ref={buttonsRef}>
            <Button 
                variant="contained" 
                color="primary" 
                size="large"
                endIcon={<ArrowForwardIcon />}
                href="/quote"
            >
              Request a Quote
            </Button>
            <Button 
                variant="outlined" 
                color="secondary" 
                size="large"
                href="/contact"
            >
              Speak to a Representative
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}