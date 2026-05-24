package com.taskflow.service;

import com.taskflow.dto.TaskDTO;
import com.taskflow.entity.TaskStatus;

import java.util.List;

public interface TaskService {
    TaskDTO createTask(TaskDTO taskDTO);
    List<TaskDTO> getAllTasks();
    TaskDTO getTaskById(Long id);
    TaskDTO updateTask(Long id, TaskDTO taskDTO);
    void deleteTask(Long id);
    TaskDTO updateTaskStatus(Long id, TaskStatus status);
    TaskDTO assignUserToTask(Long taskId, Long userId);
    List<TaskDTO> getTasksByProject(Long projectId);
    List<TaskDTO> getTasksByUser(Long userId);
    List<TaskDTO> getTasksByStatus(TaskStatus status);
}
