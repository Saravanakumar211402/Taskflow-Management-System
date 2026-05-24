import React, { useEffect, useState } from 'react';
import {
  Box, Typography, TextField, Button, Paper, MenuItem, Select,
  InputLabel, FormControl, Alert, CircularProgress,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import UserDropdown from '../components/UserDropdown';
import taskService from '../services/taskService';
import projectService from '../services/projectService';

export default function EditTask() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([taskService.getById(id), projectService.getAll()])
      .then(([task, projs]) => {
        setForm({
          title: task.title || '',
          description: task.description || '',
          status: task.status || 'TODO',
          priority: task.priority || 'MEDIUM',
          dueDate: task.dueDate || '',
          projectId: task.projectId || '',
          assignedTo: task.assignedTo || '',
        });
        setProjects(projs);
      })
      .catch((e) => setError(e.message));
  }, [id]);

  const handleSubmit = async () => {
    if (!form.title.trim()) { setError('Title is required'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        projectId: form.projectId || null,
        assignedTo: form.assignedTo || null,
        dueDate: form.dueDate || null,
      };
      await taskService.update(id, payload);
      navigate('/tasks');
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  if (!form) return <Box display="flex" justifyContent="center" mt={6}><CircularProgress /></Box>;

  return (
    <Box maxWidth={600} mx="auto">
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/tasks')} sx={{ mb: 2 }}>
        Back to Board
      </Button>
      <Paper sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>
          Edit Task
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box display="flex" flexDirection="column" gap={2.5}>
          <TextField
            label="Title *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            fullWidth
          />
          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            multiline
            rows={3}
            fullWidth
          />
          <Box display="flex" gap={2}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={form.status}
                label="Status"
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <MenuItem value="TODO">To Do</MenuItem>
                <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
                <MenuItem value="DONE">Done</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Priority</InputLabel>
              <Select
                value={form.priority}
                label="Priority"
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                <MenuItem value="LOW">Low</MenuItem>
                <MenuItem value="MEDIUM">Medium</MenuItem>
                <MenuItem value="HIGH">High</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <TextField
            label="Due Date"
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />
          <FormControl fullWidth>
            <InputLabel>Project</InputLabel>
            <Select
              value={form.projectId}
              label="Project"
              onChange={(e) => setForm({ ...form, projectId: e.target.value })}
            >
              <MenuItem value=""><em>None</em></MenuItem>
              {projects.map((p) => (
                <MenuItem key={p.projectId} value={p.projectId}>
                  {p.projectName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <UserDropdown
            value={form.assignedTo}
            onChange={(v) => setForm({ ...form, assignedTo: v })}
          />
          <Box display="flex" gap={2} justifyContent="flex-end" mt={1}>
            <Button variant="outlined" onClick={() => navigate('/tasks')}>Cancel</Button>
            <Button variant="contained" onClick={handleSubmit} disabled={saving}>
              {saving ? <CircularProgress size={20} /> : 'Update Task'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
