import React from 'react';
import {
  Card, CardContent, Typography, Box, IconButton, Tooltip, Chip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import FolderIcon from '@mui/icons-material/Folder';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

export default function ProjectCard({ project, onEdit, onDelete }) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderTop: '4px solid #1565c0',
        '&:hover': { boxShadow: 4 },
        transition: 'box-shadow 0.2s',
      }}
    >
      <CardContent sx={{ flex: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box display="flex" alignItems="center" gap={1}>
            <FolderIcon color="primary" />
            <Typography variant="h6" fontWeight={600}>
              {project.projectName}
            </Typography>
          </Box>
          <Box>
            <Tooltip title="Edit">
              <IconButton size="small" onClick={() => onEdit(project)}>
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton size="small" color="error" onClick={() => onDelete(project.projectId)}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {project.description && (
          <Typography variant="body2" color="text.secondary" mt={1}>
            {project.description}
          </Typography>
        )}

        <Box display="flex" gap={1} mt={2} flexWrap="wrap">
          {project.startDate && (
            <Chip
              icon={<CalendarTodayIcon />}
              label={`Start: ${project.startDate}`}
              size="small"
              variant="outlined"
            />
          )}
          {project.endDate && (
            <Chip
              icon={<CalendarTodayIcon />}
              label={`End: ${project.endDate}`}
              size="small"
              variant="outlined"
              color="warning"
            />
          )}
          {project.createdByName && (
            <Chip label={`By: ${project.createdByName}`} size="small" />
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
