'use client';
import { useRef } from 'react';
import { Box, Container, Grid, Typography, Card, CardContent } from '@mui/material';
import { services } from '@/utils/servicesData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesGrid() {
  const sectionRef = useRef();

  useGSAP(() => {
    const cards = gsap.utils.toArray('.service-card');
    
    gsap.from(cards, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }, { scope: sectionRef });

  return (
    <Box ref={sectionRef} sx={{ py: 15, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Typography variant="h2" align="center" sx={{ mb: 8 }}>
          Our Core <span style={{ color: '#00e5ff' }}>Capabilities</span>
        </Typography>
        
        <Grid container spacing={4}>
          {services.map((service) => (
            <Grid item xs={12} md={4} key={service.id}>
              <Card 
                className="service-card"
                sx={{ 
                  height: '100%', 
                  bgcolor: 'background.paper',
                  border: '1px solid rgba(255,255,255,0.05)',
                  transition: 'all 0.4s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    borderColor: 'primary.main',
                    transform: 'translateY(-10px)',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                  }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ color: 'secondary.main', mb: 2 }}>
                    {service.icon}
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}