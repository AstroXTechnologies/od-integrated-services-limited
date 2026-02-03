'use client';
import { createTheme } from '@mui/material/styles';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const playfair = Playfair_Display({ subsets: ['latin'] });

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00e5ff' },
    secondary: { main: '#ff9100' },
    background: { default: '#0a1929', paper: '#0d2136' },
    text: { primary: '#ffffff', secondary: '#b2bac2' },
  },
  typography: {
    fontFamily: inter.style.fontFamily,
    h1: { fontFamily: playfair.style.fontFamily, fontWeight: 700 },
    h2: { fontFamily: playfair.style.fontFamily, fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 0, textTransform: 'none' },
      },
    },
  },
});

export default theme;