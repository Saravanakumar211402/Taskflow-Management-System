import React, { useEffect, useState } from 'react';
import {
  Box, Grid, Typography, Button, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, CircularProgress, Alert, Snackbar,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ProjectCard from '../components/ProjectCard';
import UserDropdown from '../components/UserDropdown';
import projectService from '../services/projectService';

const emptyForm = {
  projectName: '', description: '', startDate: '', endDate: '', createdBy: '',
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [snack, setSnack] = useState('');
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    projectService.getAll()
      .then(setProjects)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleOpen = (project = null) => {
    if (project) {
      setForm({
        projectName: project.projectName || '',
        description: project.description || '',
        startDate: project.startDate || '',
        endDate: project.endDate || '',
        createdBy: project.createdBy || '',
      });
      setEditId(project.projectId);
    } else {
      setForm(emptyForm);
      setEditId(null);
    }
    setOpen(true);
  };

  const handleSave = async () => {
    if (!form.projectName.trim()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        createdBy: form.createdBy || null,
        startDate: form.startDate || null,
        endDate: form.endDate || null,
      };
      if (editId) {
        await projectService.update(editId, payload);
        setSnack('Project updated!');
      } else {
        await projectService.create(payload);
        setSnack('Project created!');
      }
      setOpen(false);
      load();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await projectService.remove(id);
      setSnack('Project deleted!');
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading) return <Box display="flex" justifyContent="center" mt={6}><CircularProgress /></Box>;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={700}>Projects</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
          New Project
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {projects.length === 0 ? (
        <Box textAlign="center" mt={8}>
          <Typography color="text.secondary">No projects yet. Create your first one!</Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {projects.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p.projectId}>
              <ProjectCard project={p} onEdit={handleOpen} onDelete={handleDelete} />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editId ? 'Edit Project' : 'Create Project'}</DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2} mt={1}>
            <TextField
              label="Project Name *"
              value={form.projectName}
              onChange={(e) => setForm({ ...form, projectName: e.target.value })}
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
            <TextField
              label="Start Date"
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="End Date"
              type="date"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <UserDropdown
              value={form.createdBy}
              onChange={(v) => setForm({ ...form, createdBy: v })}
              label="Created By"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={saving || !form.projectName.trim()}>
            {saving ? 'Saving…' : editId ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={!!snack}
        autoHideDuration={3000}
        onClose={() => setSnack('')}
        message={snack}
      />
    </Box>
  );
}
