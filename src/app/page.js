'use client';

import React, { useRef, useState } from 'react';
import { 
  Box, Container, Typography, Button, Grid, Card, CardContent, 
  CardMedia, TextField, Stack, IconButton, Divider, AppBar, Toolbar, 
  Avatar, Paper, useScrollTrigger, Slide, Chip, MenuItem, InputAdornment, Fade,
  ThemeProvider, createTheme, CssBaseline, Drawer, List, ListItem, ListItemButton, ListItemText
} from '@mui/material';
import { 
  CleaningServices, LocalShipping, Foundation, Group, 
  BugReport, Business, ArrowForward, Menu, Phone, Email, LocationOn,
  Speed, Security, Engineering, FormatQuote, CheckCircle, Facebook, LinkedIn, Twitter,
  Star, Bolt, VerifiedUser, Person, BusinessCenter, Message, Send, Layers, Close
} from '@mui/icons-material';

// --- ANIMATION LIBRARIES ---
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// --- 3D LIBRARIES ---
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, PerspectiveCamera } from '@react-three/drei';

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 1. DATA & CONSTANTS
// ==========================================
const navItems = ['Home', 'Services', 'About', 'Contact'];

const services = [
  {
    id: 1,
    title: "Industrial Cleaning",
    description: "Eco-friendly deep cleaning for factories and commercial complexes using specialized industrial equipment.",
    icon: <CleaningServices />,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Logistics",
    description: "Optimized haulage, distribution, and global supply chain solutions tailored for enterprise scale.",
    icon: <LocalShipping />,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Construction",
    description: "End-to-end civil engineering, renovation, and large-scale building projects with precision.",
    icon: <Foundation />,
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Manpower",
    description: "Sourcing and training skilled personnel for specialized industries including oil, gas, and tech.",
    icon: <Group />,
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Fumigation",
    description: "WHO-approved environmental management and pest control using safe, industrial-grade protocols.",
    icon: <BugReport />,
    image: "https://images.unsplash.com/photo-1632214376485-64903328e19c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Facility Mgmt",
    description: "Comprehensive property upkeep, high-end security, and preventative asset maintenance.",
    icon: <Business />,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
  },
];

const testimonials = [
    { id: 1, name: "Sarah Jenkins", role: "Facility Manager", text: "OD Integrated transformed our facility maintenance. Their team is punctual, incredibly thorough, and they handle issues before we even notice them." },
    { id: 2, name: "David Okonkwo", role: "Logistics Director", text: "Reliable haulage services that we can count on. They handled our nationwide distribution network seamlessly during our peak season." },
    { id: 3, name: "Global Construction Ltd", role: "Partner", text: "Their manpower supply services provided us with skilled labor exactly when we needed it, reducing our project downtime significantly." }
];

const theme = createTheme({
  typography: {
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  palette: {
    mode: 'dark',
    primary: { main: '#00e5ff' },
    secondary: { main: '#ff9100' },
    background: { default: '#050c12', paper: '#0a1929' }
  }
});

// ==========================================
// 2. SUB-COMPONENTS (3D & UI)
// ==========================================
function ConnectedMesh() {
  const meshRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if(meshRef.current) {
        meshRef.current.rotation.y = t * 0.05;
        meshRef.current.rotation.x = t * 0.02;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={2}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#00e5ff" wireframe transparent opacity={0.15} />
        <mesh>
            <icosahedronGeometry args={[1, 0]} />
            <meshBasicMaterial color="#0a1929" transparent opacity={0.9} />
        </mesh>
      </mesh>
    </Float>
  );
}

function CorporateScene() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ff9100" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#00e5ff" />
        <ConnectedMesh />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
}

function HideOnScroll(props) {
  const { children, window } = props;
  const trigger = useScrollTrigger({ target: window ? window() : undefined });
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

// ==========================================
// 3. MAIN PAGE COMPONENT
// ==========================================
export default function Home(props) {
  const containerRef = useRef();
  const heroTextRef = useRef();
  const servicesRef = useRef();
  const statsRef = useRef();
  const workflowRef = useRef();
  const testimonialRef = useRef();

  const [formStep, setFormStep] = useState('idle');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStep('sending');
    setTimeout(() => setFormStep('success'), 1500);
  };
  
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(heroTextRef.current.children, {
      y: 100, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
    });

    const cards = gsap.utils.toArray('.service-card');
    gsap.set(cards, { opacity: 1, y: 0 });
    gsap.from(cards, {
      scrollTrigger: {
        trigger: servicesRef.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      y: 60, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
    });

    gsap.from(".stat-item", {
        scrollTrigger: { trigger: statsRef.current, start: 'top 90%' },
        scale: 0.5, opacity: 0, duration: 0.6, stagger: 0.15, ease: 'back.out(1.7)'
    });

    gsap.from(".workflow-item", {
        scrollTrigger: { trigger: workflowRef.current, start: 'top 80%' },
        x: -50, opacity: 0, duration: 0.8, stagger: 0.3, ease: 'power2.out'
    });

    const tCards = gsap.utils.toArray('.testimonial-card');
    gsap.from(tCards, {
        scrollTrigger: { trigger: testimonialRef.current, start: 'top 85%' },
        y: 100, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
        onComplete: () => {
            tCards.forEach((card, i) => {
                gsap.to(card, {
                    y: -15, 
                    duration: 2 + (i * 0.5), 
                    yoyo: true, 
                    repeat: -1, 
                    ease: "sine.inOut"
                });
            });
        }
    });

  }, { scope: containerRef });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <main ref={containerRef} style={{ overflowX: 'hidden' }}>
        
        {/* 1. STYLISH NAVBAR */}
        <HideOnScroll {...props}>
          <AppBar position="fixed" sx={{ bgcolor: 'transparent', boxShadow: 'none', pt: 2 }}>
              <Container maxWidth="lg">
                  <Box sx={{ 
                      bgcolor: 'rgba(13, 33, 54, 0.7)', 
                      backdropFilter: 'blur(20px)', 
                      borderRadius: '100px', 
                      border: '1px solid rgba(255,255,255,0.08)',
                      px: {xs: 2, md: 4}, py: 1.5,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
                  }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Layers sx={{ color: 'primary.main', fontSize: 28 }} />
                          <Typography variant="h6" sx={{ fontWeight: 900, color: 'white', letterSpacing: -0.5 }}>
                              OD<span style={{color: '#00e5ff'}}>INTEGRATED</span>
                          </Typography>
                      </Box>

                      {/* Desktop Links */}
                      <Stack direction="row" spacing={4} sx={{ display: { xs: 'none', md: 'flex' } }}>
                          {navItems.map((item) => (
                              <Typography 
                                  key={item} 
                                  component="a" 
                                  href={`#${item.toLowerCase()}`}
                                  sx={{ 
                                      color: 'rgba(255,255,255,0.7)', 
                                      textDecoration: 'none', 
                                      fontSize: '0.85rem', 
                                      fontWeight: 600,
                                      letterSpacing: 0.5,
                                      transition: 'all 0.3s',
                                      '&:hover': { color: 'primary.main' }
                                  }}
                              >
                                  {item}
                              </Typography>
                          ))}
                      </Stack>

                      <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button 
                              variant="contained" 
                              color="primary" 
                              href="#quote"
                              sx={{ 
                                  display: { xs: 'none', sm: 'inline-flex' },
                                  borderRadius: '100px', 
                                  px: 3, 
                                  boxShadow: '0 8px 20px rgba(0, 229, 255, 0.3)' 
                              }}
                          >
                              Get Quote
                          </Button>
                          <IconButton 
                            onClick={handleDrawerToggle}
                            sx={{ display: { xs: 'flex', md: 'none' }, color: 'white' }}
                          >
                              <Menu />
                          </IconButton>
                      </Box>
                  </Box>
              </Container>
          </AppBar>
        </HideOnScroll>

        {/* Mobile Drawer */}
        <Drawer
            anchor="right"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            PaperProps={{
                sx: {
                    width: '280px',
                    bgcolor: 'rgba(5, 12, 18, 0.95)',
                    backdropFilter: 'blur(20px)',
                    borderLeft: '1px solid rgba(255,255,255,0.1)',
                    p: 3
                }
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
                <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
                    <Close />
                </IconButton>
            </Box>
            <List sx={{ mt: 2 }}>
                {navItems.map((item) => (
                    <ListItem key={item} disablePadding sx={{ mb: 2 }}>
                        <ListItemButton 
                            component="a" 
                            href={`#${item.toLowerCase()}`} 
                            onClick={handleDrawerToggle}
                            sx={{ borderRadius: 2 }}
                        >
                            <ListItemText 
                                primary={item} 
                                primaryTypographyProps={{ 
                                    sx: { fontWeight: 700, fontSize: '1.2rem', color: 'white' } 
                                }} 
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Box sx={{ mt: 'auto', pt: 4 }}>
                <Button 
                    fullWidth 
                    variant="contained" 
                    href="#quote" 
                    onClick={handleDrawerToggle}
                    sx={{ py: 2, borderRadius: 3 }}
                >
                    Get a Quote
                </Button>
            </Box>
        </Drawer>

        {/* 2. HERO SECTION */}
        <Box id="home" sx={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
          <CorporateScene />
          <Container maxWidth="lg">
            <Box sx={{ maxWidth: '800px', zIndex: 10, position: 'relative', p: 2 }}>
              <Box ref={heroTextRef}>
                <Box sx={{ display: 'inline-block', px: 2, py: 0.5, borderRadius: 1, bgcolor: 'rgba(0, 229, 255, 0.1)', mb: 3 }}>
                  <Typography variant="subtitle2" color="primary" sx={{ letterSpacing: 2, fontWeight: 700, textTransform: 'uppercase' }}>
                      Multi-Service Excellence
                  </Typography>
                </Box>
                <Typography variant="h1" sx={{ mb: 2, lineHeight: 1.1, fontSize: { xs: '3rem', md: '5.5rem' } }}>
                  Operational Precision, <br /> 
                  <span style={{ color: '#ff9100' }}>Strategic Execution.</span>
                </Typography>
                <Typography variant="h5" color="text.secondary" sx={{ mb: 4, fontWeight: 300, fontSize: { xs: '1.1rem', md: '1.4rem' }, maxWidth: '650px' }}>
                  Your trusted partner for Integrated Logistics, Construction, Facility Management, and Environmental Solutions.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button variant="contained" color="primary" size="large" endIcon={<ArrowForward />} href="#services">
                    Explore Services
                  </Button>
                  <Button variant="outlined" color="inherit" size="large" href="#quote" sx={{ borderColor: 'rgba(255,255,255,0.3)' }}>
                    Contact Support
                  </Button>
                </Stack>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* 3. STATS SECTION */}
        <Box ref={statsRef} sx={{ py: {xs: 8, md: 12}, bgcolor: 'background.default', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <Container maxWidth="lg">
              <Grid container spacing={3}>
                  {[
                      { icon: <Speed />, num: "98%", label: "On-Time Delivery", desc: "Across all logistics routes" },
                      { icon: <Security />, num: "100%", label: "Safety Rating", desc: "Zero incident workplace policy" },
                      { icon: <Engineering />, num: "500+", label: "Projects Done", desc: "Industrial and civil works" },
                      { icon: <Group />, num: "1k+", label: "Professionals", desc: "Skilled & certified workforce" },
                  ].map((stat, idx) => (
                      <Grid item xs={12} sm={6} md={3} key={idx} className="stat-item">
                          <Box sx={{ 
                              p: 4, 
                              height: '100%',
                              borderRadius: 8, 
                              bgcolor: 'rgba(255,255,255,0.02)',
                              border: '1px solid rgba(255,255,255,0.05)',
                              transition: 'all 0.3s',
                              '&:hover': { transform: 'translateY(-10px)', bgcolor: 'rgba(0, 229, 255, 0.05)', borderColor: 'primary.main' }
                          }}>
                              <Avatar sx={{ bgcolor: 'rgba(0, 229, 255, 0.1)', color: 'primary.main', mb: 2 }}>{stat.icon}</Avatar>
                              <Typography variant="h3" sx={{ fontWeight: 900, color: 'white' }}>{stat.num}</Typography>
                              <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 700, mb: 1 }}>{stat.label}</Typography>
                              <Typography variant="body2" color="text.secondary">{stat.desc}</Typography>
                          </Box>
                      </Grid>
                  ))}
              </Grid>
          </Container>
        </Box>

        {/* 4. SERVICES SECTION */}
        <Box id="services" ref={servicesRef} sx={{ py: {xs: 10, md: 20}, position: 'relative' }}>
          <Container maxWidth="lg">
            <Box sx={{ mb: 10, textAlign: 'center' }}>
              <Chip label="OUR EXPERTISE" color="primary" variant="outlined" sx={{ fontWeight: 800, mb: 2 }} />
              <Typography variant="h2" sx={{ fontSize: {xs: '2.5rem', md: '3.5rem'}, mb: 2 }}>Premium Industrial <span style={{ color: '#00e5ff' }}>Capabilities</span></Typography>
            </Box>
            
            <Grid container spacing={3}>
              {services.slice(0, 3).map((service, idx) => (
                <Grid item xs={12} sm={idx % 3 === 0 ? 12 : 6} md={idx % 4 === 0 ? 8 : 4} key={service.id}>
                  <Card 
                    className="service-card"
                    sx={{ 
                      height: '400px', 
                      borderRadius: 8,
                      position: 'relative',
                      overflow: 'hidden',
                      border: '1px solid rgba(255,255,255,0.1)',
                      '&:hover .service-img': { transform: 'scale(1.1)' },
                      '&:hover .service-content': { transform: 'translateY(0)' }
                    }}
                  >
                    <Box 
                      className="service-img"
                      component="img"
                      src={service.image}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                    />
                    <Box sx={{ 
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'linear-gradient(to top, rgba(5, 12, 18, 0.95) 20%, transparent 100%)'
                    }} />
                    
                    <Box className="service-content" sx={{ 
                        position: 'absolute', bottom: 0, left: 0, p: 4, width: '100%',
                        transition: 'transform 0.4s ease', transform: 'translateY(20px)'
                    }}>
                        <Avatar sx={{ bgcolor: 'primary.main', mb: 2 }}>{service.icon}</Avatar>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>{service.title}</Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>{service.description}</Typography>
                        <Button variant="text" color="primary" endIcon={<ArrowForward />}>Learn More</Button>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* 5. ABOUT US SECTION */}
        <Box sx={{ py: 15, bgcolor: '#07111a' }}>
           <Container maxWidth="lg">
              <Grid container spacing={8} alignItems="center">
                  <Grid item xs={12} md={6}>
                      <Box sx={{ position: 'relative' }}>
                          <Box sx={{ 
                              position: 'absolute', top: -20, left: -20, right: 20, bottom: 20, 
                              border: '2px solid #00e5ff', borderRadius: 8, zIndex: 0 
                          }} />
                          <Box 
                              component="img"
                              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
                              sx={{ width: '100%', borderRadius: 8, position: 'relative', zIndex: 1, filter: 'grayscale(0.5)' }}
                          />
                      </Box>
                  </Grid>
                  <Grid item xs={12} md={6}>
                      <Typography variant="overline" color="primary" sx={{ letterSpacing: 4, fontWeight: 900 }}>ESTABLISHED EXCELLENCE</Typography>
                      <Typography variant="h2" sx={{ mb: 4, mt: 1, lineHeight: 1.2 }}>Engineering Your Business <span style={{color: '#ff9100'}}>Success</span></Typography>
                      <Typography variant="body1" sx={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, mb: 4 }}>
                          OD Integrated Services Limited is a multi-sector powerhouse. We bridge the gap between complex logistical needs and high-precision technical engineering. 
                      </Typography>
                      <Grid container spacing={3}>
                          {['ISO Certified', '24/7 Support', 'Global Network'].map((item) => (
                              <Grid item xs={6} key={item}>
                                  <Stack direction="row" spacing={1} alignItems="center">
                                      <CheckCircle color="primary" fontSize="small" />
                                      <Typography variant="subtitle2" sx={{fontWeight: 700}}>{item}</Typography>
                                  </Stack>
                              </Grid>
                          ))}
                      </Grid>
                  </Grid>
              </Grid>
           </Container>
        </Box>

        {/* 6. WORKFLOW SECTION */}
        <Box ref={workflowRef} sx={{ py: 15 }}>
          <Container maxWidth="lg">
              <Box sx={{ textAlign: 'center', mb: 10 }}>
                  <Typography variant="h3" sx={{ mb: 2 }}>How We Deliver <span style={{color: '#00e5ff'}}>Results</span></Typography>
                  <Typography variant="body1" color="text.secondary">A streamlined process refined over a decade of service.</Typography>
              </Box>
              <Grid container spacing={4}>
                  {[
                      { step: "01", title: "Site Audit", desc: "Comprehensive assessment of your operational environment." },
                      { step: "02", title: "Custom Strategy", desc: "Developing a bespoke plan tailored to your budget and goals." },
                      { step: "03", title: "Rapid Deployment", desc: "Moving men and machinery with tactical precision." },
                      { step: "04", title: "Continuous Ops", desc: "Monitoring and maintenance for long-term reliability." }
                  ].map((item, i) => (
                      <Grid item xs={12} sm={6} md={3} key={i} className="workflow-item">
                          <Box sx={{ position: 'relative', p: 4, height: '100%', bgcolor: 'rgba(255,255,255,0.02)', borderRadius: 6, border: '1px solid rgba(255,255,255,0.05)' }}>
                              <Typography variant="h1" sx={{ position: 'absolute', top: -20, right: 20, opacity: 0.05, fontWeight: 900 }}>{item.step}</Typography>
                              <Box sx={{ width: 40, height: 4, bgcolor: 'primary.main', mb: 3 }} />
                              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>{item.title}</Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>{item.desc}</Typography>
                          </Box>
                      </Grid>
                  ))}
              </Grid>
          </Container>
        </Box>

        {/* 7. TESTIMONIALS */}
        <Box ref={testimonialRef} sx={{ py: 15, bgcolor: '#050c12' }}>
            <Container maxWidth="lg">
              <Typography variant="h3" align="center" sx={{ mb: 8 }}>Trusted by Industry <span style={{color: '#00e5ff'}}>Giants</span></Typography>
              <Grid container spacing={4}>
                  {testimonials.map((t) => (
                      <Grid item xs={12} md={4} key={t.id}>
                          <Paper className="testimonial-card" sx={{ 
                              p: 5, borderRadius: 8, bgcolor: 'rgba(13, 33, 54, 0.4)', backdropFilter: 'blur(20px)',
                              border: '1px solid rgba(255,255,255,0.05)', position: 'relative'
                          }}>
                              <FormatQuote sx={{ fontSize: 60, color: 'primary.main', opacity: 0.2, position: 'absolute', top: 20, right: 20 }} />
                              <Typography variant="body1" sx={{ mb: 4, fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', lineHeight: 1.8 }}>
                                  &quot;{t.text}&quot;
                              </Typography>
                              <Stack direction="row" spacing={2} alignItems="center">
                                  <Avatar sx={{ bgcolor: 'secondary.main', width: 50, height: 50 }}>{t.name[0]}</Avatar>
                                  <Box>
                                      <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{t.name}</Typography>
                                      <Typography variant="caption" color="primary.main" sx={{fontWeight: 700, letterSpacing: 1}}>{t.role}</Typography>
                                  </Box>
                              </Stack>
                          </Paper>
                      </Grid>
                  ))}
              </Grid>
            </Container>
        </Box>

        {/* 8. QUOTE FORM */}
        <Box id="quote" sx={{ py: {xs: 10, md: 20}, background: 'linear-gradient(180deg, #050c12 0%, #00e5ff05 100%)' }}>
          <Container maxWidth="lg">
              <Grid container sx={{ borderRadius: 10, overflow: 'hidden', boxShadow: '0 50px 100px rgba(0,0,0,0.5)' }}>
                  <Grid item xs={12} md={5} sx={{ bgcolor: 'primary.main', p: {xs: 4, md: 8}, color: '#050c12' }}>
                      <Typography variant="h3" sx={{ fontWeight: 900, mb: 3 }}>Let&apos;s Build Something <br /> Massive.</Typography>
                      <Typography variant="body1" sx={{ mb: 6, fontWeight: 500, opacity: 0.8 }}>Request a comprehensive project quote and technical consultation from our engineering leads.</Typography>
                      
                      <Stack spacing={4}>
                          {[
                              { label: "Global Headquarters", val: "Lagos, Nigeria", icon: <LocationOn /> },
                              { label: "Support Email", val: "ops@odintegrated.com", icon: <Email /> },
                              { label: "Project Hotline", val: "+234 800 123 4567", icon: <Phone /> },
                          ].map((c, i) => (
                              <Stack key={i} direction="row" spacing={2} alignItems="center">
                                  <Avatar sx={{ bgcolor: 'rgba(5, 12, 18, 0.1)', color: '#050c12' }}>{c.icon}</Avatar>
                                  <Box>
                                      <Typography variant="caption" sx={{fontWeight: 800, textTransform: 'uppercase'}}>{c.label}</Typography>
                                      <Typography variant="body1" sx={{fontWeight: 700}}>{c.val}</Typography>
                                  </Box>
                              </Stack>
                          ))}
                      </Stack>
                  </Grid>

                  <Grid item xs={12} md={7} sx={{ bgcolor: '#0d1a29', p: {xs: 4, md: 8} }}>
                      {formStep === 'success' ? (
                          <Fade in>
                              <Box sx={{ textAlign: 'center', py: 10 }}>
                                  <CheckCircle sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
                                  <Typography variant="h4" sx={{ fontWeight: 800 }}>Success!</Typography>
                                  <Typography variant="body1" color="text.secondary">We&apos;ll be in touch within 12 hours.</Typography>
                                  <Button sx={{mt: 4}} onClick={() => setFormStep('idle')}>Send New Request</Button>
                              </Box>
                          </Fade>
                      ) : (
                          <Box component="form" onSubmit={handleSubmit}>
                              <Grid container spacing={3}>
                                  <Grid item xs={12} sm={6}>
                                      <TextField fullWidth label="Your Name" variant="filled" required sx={{ bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }} />
                                  </Grid>
                                  <Grid item xs={12} sm={6}>
                                      <TextField fullWidth label="Enterprise Email" variant="filled" required sx={{ bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }} />
                                  </Grid>
                                  <Grid item xs={12}>
                                      <TextField fullWidth label="Service required" select variant="filled" defaultValue="" required sx={{ bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
                                          {services.map(s => <MenuItem key={s.id} value={s.title}>{s.title}</MenuItem>)}
                                      </TextField>
                                  </Grid>
                                  <Grid item xs={12}>
                                      <TextField fullWidth multiline rows={4} label="Project scope and details" variant="filled" required sx={{ bgcolor: 'rgba(255,255,255,0.03)', borderRadius: 2 }} />
                                  </Grid>
                                  <Grid item xs={12}>
                                      <Button type="submit" fullWidth variant="contained" size="large" sx={{ py: 2.5, borderRadius: 3, fontWeight: 900, fontSize: '1.1rem' }}>
                                          {formStep === 'sending' ? 'Sending Request...' : 'Initialize Consultation'}
                                      </Button>
                                  </Grid>
                              </Grid>
                          </Box>
                      )}
                  </Grid>
              </Grid>
          </Container>
        </Box>

        {/* 9. FOOTER */}
        <Box sx={{ bgcolor: '#03080d', pt: 10, pb: 5 }}>
          <Container maxWidth="lg">
            <Grid container spacing={6} sx={{ mb: 8 }}>
              <Grid item xs={12} md={4}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <Layers sx={{ color: 'primary.main', mr: 1 }} />
                      <Typography variant="h5" sx={{ fontWeight: 900 }}>OD INTEGRATED</Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 300, lineHeight: 2 }}>
                      Providing world-class industrial support, logistics, and engineering solutions to Africa&apos;s leading brands.
                  </Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, mb: 3 }}>QUICK LINKS</Typography>
                  {['Services', 'About Us', 'Projects', 'Careers'].map(l => (
                      <Typography key={l} variant="body2" color="text.secondary" sx={{ mb: 1.5, cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>{l}</Typography>
                  ))}
              </Grid>
              <Grid item xs={6} md={2}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, mb: 3 }}>SERVICES</Typography>
                  {['Logistics', 'Cleaning', 'Fumigation', 'Manpower'].map(l => (
                      <Typography key={l} variant="body2" color="text.secondary" sx={{ mb: 1.5, cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>{l}</Typography>
                  ))}
              </Grid>
              <Grid item xs={12} md={4}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, mb: 3 }}>NEWSLETTER</Typography>
                  <Stack direction="row" spacing={1}>
                      <TextField fullWidth size="small" placeholder="Enter your email" sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />
                      <IconButton color="primary" sx={{ bgcolor: 'primary.main', color: '#050c12', '&:hover': {bgcolor: 'primary.dark'} }}><ArrowForward /></IconButton>
                  </Stack>
              </Grid>
            </Grid>
            
            <Divider sx={{ mb: 4, borderColor: 'rgba(255,255,255,0.05)' }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Typography variant="caption" color="text.secondary">© {new Date().getFullYear()} OD Integrated Services Limited. All rights reserved.</Typography>
              <Stack direction="row" spacing={2}>
                  {[<Facebook key="fb" />, <Twitter key="tw" />, <LinkedIn key="li" />].map((icon, i) => (
                      <IconButton key={i} size="small" sx={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>{icon}</IconButton>
                  ))}
              </Stack>
            </Box>
          </Container>
        </Box>
      </main>
    </ThemeProvider>
  );
}