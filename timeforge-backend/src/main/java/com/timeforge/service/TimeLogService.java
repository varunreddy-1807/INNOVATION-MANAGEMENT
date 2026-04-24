package com.timeforge.service;

import com.timeforge.entity.Task;
import com.timeforge.entity.TimeLog;
import com.timeforge.repository.TaskRepository;
import com.timeforge.repository.TimeLogRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class TimeLogService {

    private final TimeLogRepository timeLogRepository;
    private final TaskRepository taskRepository;

    public TimeLogService(TimeLogRepository timeLogRepository, TaskRepository taskRepository) {
        this.timeLogRepository = timeLogRepository;
        this.taskRepository = taskRepository;
    }

    public TimeLog startTimer(Long taskId, Long userId) {
        Task task = taskRepository.findById(taskId).orElseThrow(() -> new RuntimeException("Task not found"));
        if (!task.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }
        TimeLog timeLog = new TimeLog();
        timeLog.setTaskId(taskId);
        timeLog.setStartTime(LocalDateTime.now());
        return timeLogRepository.save(timeLog);
    }

    public TimeLog stopTimer(Long logId, Long userId) {
        TimeLog timeLog = timeLogRepository.findById(logId).orElseThrow(() -> new RuntimeException("Log not found"));
        Task task = taskRepository.findById(timeLog.getTaskId()).orElseThrow(() -> new RuntimeException("Task not found"));
        if (!task.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }
        timeLog.setEndTime(LocalDateTime.now());
        return timeLogRepository.save(timeLog);
    }
}
