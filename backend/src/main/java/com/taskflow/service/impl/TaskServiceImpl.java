package com.taskflow.service.impl;

import com.taskflow.dto.TaskDTO;
import com.taskflow.entity.Project;
import com.taskflow.entity.Task;
import com.taskflow.entity.TaskStatus;
import com.taskflow.entity.User;
import com.taskflow.exception.ResourceNotFoundException;
import com.taskflow.repository.ProjectRepository;
import com.taskflow.repository.TaskRepository;
import com.taskflow.repository.UserRepository;
import com.taskflow.service.TaskService;
import com.taskflow.util.AppConstants;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;

    @Override
    public TaskDTO createTask(TaskDTO dto) {
        Task task = toEntity(dto);
        return toDTO(taskRepository.save(task));
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskDTO> getAllTasks() {
        return taskRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public TaskDTO getTaskById(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(AppConstants.TASK_NOT_FOUND + id));
        return toDTO(task);
    }

    @Override
    public TaskDTO updateTask(Long id, TaskDTO dto) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(AppConstants.TASK_NOT_FOUND + id));

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setStatus(dto.getStatus() != null ? dto.getStatus() : task.getStatus());
        task.setPriority(dto.getPriority() != null ? dto.getPriority() : task.getPriority());
        task.setDueDate(dto.getDueDate());

        if (dto.getProjectId() != null) {
            Project project = projectRepository.findById(dto.getProjectId())
                    .orElseThrow(() -> new ResourceNotFoundException(AppConstants.PROJECT_NOT_FOUND + dto.getProjectId()));
            task.setProject(project);
        }

        if (dto.getAssignedTo() != null) {
            User user = userRepository.findById(dto.getAssignedTo())
                    .orElseThrow(() -> new ResourceNotFoundException(AppConstants.USER_NOT_FOUND + dto.getAssignedTo()));
            task.setAssignedTo(user);
        }

        return toDTO(taskRepository.save(task));
    }

    @Override
    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new ResourceNotFoundException(AppConstants.TASK_NOT_FOUND + id);
        }
        taskRepository.deleteById(id);
    }

    @Override
    public TaskDTO updateTaskStatus(Long id, TaskStatus status) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(AppConstants.TASK_NOT_FOUND + id));
        task.setStatus(status);
        return toDTO(taskRepository.save(task));
    }

    @Override
    public TaskDTO assignUserToTask(Long taskId, Long userId) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException(AppConstants.TASK_NOT_FOUND + taskId));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException(AppConstants.USER_NOT_FOUND + userId));
        task.setAssignedTo(user);
        return toDTO(taskRepository.save(task));
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskDTO> getTasksByProject(Long projectId) {
        return taskRepository.findByProject_ProjectId(projectId).stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskDTO> getTasksByUser(Long userId) {
        return taskRepository.findByAssignedTo_UserId(userId).stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskDTO> getTasksByStatus(TaskStatus status) {
        return taskRepository.findByStatus(status).stream().map(this::toDTO).collect(Collectors.toList());
    }

    // --- Mappers ---
    private Task toEntity(TaskDTO dto) {
        Task.TaskBuilder builder = Task.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .dueDate(dto.getDueDate());

        if (dto.getStatus() != null) builder.status(dto.getStatus());
        if (dto.getPriority() != null) builder.priority(dto.getPriority());

        if (dto.getProjectId() != null) {
            Project project = projectRepository.findById(dto.getProjectId())
                    .orElseThrow(() -> new ResourceNotFoundException(AppConstants.PROJECT_NOT_FOUND + dto.getProjectId()));
            builder.project(project);
        }

        if (dto.getAssignedTo() != null) {
            User user = userRepository.findById(dto.getAssignedTo())
                    .orElseThrow(() -> new ResourceNotFoundException(AppConstants.USER_NOT_FOUND + dto.getAssignedTo()));
            builder.assignedTo(user);
        }

        return builder.build();
    }

    private TaskDTO toDTO(Task task) {
        return TaskDTO.builder()
                .taskId(task.getTaskId())
                .title(task.getTitle())
                .description(task.getDescription())
                .status(task.getStatus())
                .priority(task.getPriority())
                .dueDate(task.getDueDate())
                .projectId(task.getProject() != null ? task.getProject().getProjectId() : null)
                .projectName(task.getProject() != null ? task.getProject().getProjectName() : null)
                .assignedTo(task.getAssignedTo() != null ? task.getAssignedTo().getUserId() : null)
                .assignedToName(task.getAssignedTo() != null ? task.getAssignedTo().getName() : null)
                .createdAt(task.getCreatedAt())
                .updatedAt(task.getUpdatedAt())
                .build();
    }
}
