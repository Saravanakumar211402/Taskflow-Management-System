import React, { useEffect, useState, useCallback } from 'react';
import {
  Box, Typography, Paper, CircularProgress, Alert, Button,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import taskService from '../services/taskService';
import { useNavigate } from 'react-router-dom';

const STATUSES = ['TODO', 'IN_PROGRESS', 'DONE'];
const STATUS_LABEL = { TODO: 'To Do', IN_PROGRESS: 'In Progress', DONE: 'Done' };
const STATUS_COLOR = { TODO: '#e3f2fd', IN_PROGRESS: '#fff8e1', DONE: '#e8f5e9' };
const STATUS_HEADER = { TODO: '#1565c0', IN_PROGRESS: '#f57c00', DONE: '#2e7d32' };

export default function TaskBoard() {
  const [columns, setColumns] = useState({ TODO: [], IN_PROGRESS: [], DONE: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const tasks = await taskService.getAll();
      const grouped = { TODO: [], IN_PROGRESS: [], DONE: [] };
      tasks.forEach((t) => {
        if (grouped[t.status]) grouped[t.status].push(t);
      });
      setColumns(grouped);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const onDragEnd = async (result) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const srcStatus = source.droppableId;
    const dstStatus = destination.droppableId;
    const taskId = parseInt(draggableId, 10);

    // Optimistic update
    const newColumns = { ...columns };
    const [moved] = newColumns[srcStatus].splice(source.index, 1);
    moved.status = dstStatus;
    newColumns[dstStatus].splice(destination.index, 0, moved);
    setColumns(newColumns);

    try {
      await taskService.updateStatus(taskId, dstStatus);
    } catch {
      fetchTasks(); // Revert on failure
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await taskService.remove(id);
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (task) => navigate(`/tasks/edit/${task.taskId}`);

  if (loading) return <Box display="flex" justifyContent="center" mt={6}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ m: 2 }}>{error}</Alert>;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={700}>Task Board</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/tasks/create')}
        >
          New Task
        </Button>
      </Box>

      <DragDropContext onDragEnd={onDragEnd}>
        <Box display="flex" gap={2} alignItems="flex-start">
          {STATUSES.map((status) => (
            <Box key={status} flex={1} minWidth={0}>
              <Paper
                elevation={0}
                sx={{ bgcolor: STATUS_COLOR[status], borderRadius: 2, overflow: 'hidden' }}
              >
                <Box
                  sx={{
                    bgcolor: STATUS_HEADER[status],
                    color: 'white',
                    px: 2,
                    py: 1.5,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Typography fontWeight={700}>{STATUS_LABEL[status]}</Typography>
                  <Typography
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.25)',
                      borderRadius: '50%',
                      width: 24,
                      height: 24,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    {columns[status].length}
                  </Typography>
                </Box>

                <Droppable droppableId={status}>
                  {(provided, snapshot) => (
                    <Box
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      sx={{
                        minHeight: 200,
                        p: 1.5,
                        bgcolor: snapshot.isDraggingOver
                          ? 'rgba(0,0,0,0.05)'
                          : 'transparent',
                        transition: 'background-color 0.2s',
                      }}
                    >
                      {columns[status].map((task, index) => (
                        <TaskCard
                          key={task.taskId}
                          task={task}
                          index={index}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                        />
                      ))}
                      {provided.placeholder}
                    </Box>
                  )}
                </Droppable>
              </Paper>
            </Box>
          ))}
        </Box>
      </DragDropContext>
    </Box>
  );
}
