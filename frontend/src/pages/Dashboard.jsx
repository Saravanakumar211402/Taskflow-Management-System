import React, { useEffect, useState } from 'react';
import {
  Box, Grid, Paper, Typography, CircularProgress, Alert,
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import FolderIcon from '@mui/icons-material/Folder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import taskService from '../services/taskService';
import projectService from '../services/projectService';

function StatCard({ label, value, icon, color }) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderTop: `4px solid ${color}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 2,
      }}
    >
      <Box>
        <Typography variant="h3" fontWeight={700} color={color}>
          {value}
        </Typography>
        <Typography variant="body1" color="text.secondary" mt={0.5}>
          {label}
        </Typography>
      </Box>
      <Box sx={{ color, opacity: 0.3 }}>
        {React.cloneElement(icon, { sx: { fontSize: 60 } })}
      </Box>
    </Paper>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([taskService.getAll(), projectService.getAll()])
      .then(([tasks, projects]) => {
        setStats({
          totalTasks: tasks.length,
          totalProjects: projects.length,
          done: tasks.filter((t) => t.status === 'DONE').length,
          pending: tasks.filter((t) => t.status !== 'DONE').length,
          inProgress: tasks.filter((t) => t.status === 'IN_PROGRESS').length,
          todo: tasks.filter((t) => t.status === 'TODO').length,
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Box display="flex" justifyContent="center" mt={6}><CircularProgress /></Box>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={3}>
        Dashboard
      </Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Total Projects" value={stats.totalProjects} icon={<FolderIcon />} color="#1565c0" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Total Tasks" value={stats.totalTasks} icon={<AssignmentIcon />} color="#7b1fa2" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Completed" value={stats.done} icon={<CheckCircleIcon />} color="#2e7d32" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard label="Pending" value={stats.pending} icon={<PendingIcon />} color="#e65100" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={600} mb={2} color="#1565c0">To Do</Typography>
            <Typography variant="h2" fontWeight={700}>{stats.todo}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={600} mb={2} color="#f57c00">In Progress</Typography>
            <Typography variant="h2" fontWeight={700}>{stats.inProgress}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={600} mb={2} color="#2e7d32">Done</Typography>
            <Typography variant="h2" fontWeight={700}>{stats.done}</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
