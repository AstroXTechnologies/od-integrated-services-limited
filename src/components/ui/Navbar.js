'use client';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import Link from 'next/link';

export default function Navbar() {
  return (
    <AppBar 
      position="fixed" 
      color="transparent" 
      elevation={0} 
      sx={{ 
        backdropFilter: 'blur(10px)', 
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(10, 25, 41, 0.7)'
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          {/* Logo */}
          <Typography 
            variant="h6" 
            component={Link} 
            href="/"
            sx={{ 
              flexGrow: 1, 
              fontWeight: 'bold', 
              color: 'primary.main',
              textDecoration: 'none',
              letterSpacing: 1
            }}
          >
            OD INTEGRATED
          </Typography>

          {/* Desktop Menu */}
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <Button color="inherit" component={Link} href="/">
              Home
            </Button>
            <Button color="inherit" component={Link} href="/#services">
              Services
            </Button>
            <Button 
                variant="outlined" 
                color="primary" 
                component={Link} 
                href="/quote"
                sx={{ ml: 2 }}
            >
              Get Quote
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}