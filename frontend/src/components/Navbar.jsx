import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { useNavigate, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Dashboard', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Task Board', path: '/tasks' },
  { label: 'Users', path: '/users' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppBar position="sticky" elevation={2} sx={{ bgcolor: '#1565c0' }}>
      <Toolbar>
        <IconButton color="inherit" sx={{ mr: 1 }} onClick={() => navigate('/')}>
          <AssignmentIcon />
        </IconButton>
        <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 0, mr: 4, letterSpacing: 1 }}>
          TaskFlow
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
          {navLinks.map((link) => (
            <Button
              key={link.path}
              color="inherit"
              onClick={() => navigate(link.path)}
              sx={{
                fontWeight: location.pathname === link.path ? 700 : 400,
                borderBottom: location.pathname === link.path ? '2px solid white' : 'none',
                borderRadius: 0,
              }}
            >
              {link.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
