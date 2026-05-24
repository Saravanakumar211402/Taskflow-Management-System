import React from 'react';
import {
  Card, CardContent, Typography, Chip, Box, IconButton, Tooltip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PersonIcon from '@mui/icons-material/Person';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { Draggable } from '@hello-pangea/dnd';

const priorityColor = {
  HIGH: 'error',
  MEDIUM: 'warning',
  LOW: 'success',
};

export default function TaskCard({ task, index, onEdit, onDelete }) {
  return (
    <Draggable draggableId={String(task.taskId)} index={index}>
      {(provided, snapshot) => (
        <Card
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          sx={{
            mb: 1.5,
            boxShadow: snapshot.isDragging ? 6 : 1,
            borderLeft: `4px solid`,
            borderColor:
              task.priority === 'HIGH'
                ? 'error.main'
                : task.priority === 'MEDIUM'
                ? 'warning.main'
                : 'success.main',
            cursor: 'grab',
            '&:active': { cursor: 'grabbing' },
            bgcolor: snapshot.isDragging ? '#e3f2fd' : 'background.paper',
          }}
        >
          <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Typography variant="subtitle2" fontWeight={600} sx={{ flex: 1, mr: 1 }}>
                {task.title}
              </Typography>
              <Box>
                <Tooltip title="Edit">
                  <IconButton size="small" onClick={() => onEdit(task)}>
                    <EditIcon fontSize="inherit" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton size="small" color="error" onClick={() => onDelete(task.taskId)}>
                    <DeleteIcon fontSize="inherit" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {task.description && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, fontSize: 12 }}>
                {task.description.length > 60
                  ? task.description.slice(0, 60) + '…'
                  : task.description}
              </Typography>
            )}

            <Box display="flex" alignItems="center" gap={1} mt={1} flexWrap="wrap">
              <Chip
                label={task.priority}
                size="small"
                color={priorityColor[task.priority] || 'default'}
                sx={{ fontSize: 10, height: 20 }}
              />
              {task.assignedToName && (
                <Chip
                  icon={<PersonIcon sx={{ fontSize: '12px !important' }} />}
                  label={task.assignedToName}
                  size="small"
                  variant="outlined"
                  sx={{ fontSize: 10, height: 20 }}
                />
              )}
              {task.dueDate && (
                <Chip
                  icon={<CalendarTodayIcon sx={{ fontSize: '12px !important' }} />}
                  label={task.dueDate}
                  size="small"
                  variant="outlined"
                  sx={{ fontSize: 10, height: 20 }}
                />
              )}
            </Box>
          </CardContent>
        </Card>
      )}
    </Draggable>
  );
}
