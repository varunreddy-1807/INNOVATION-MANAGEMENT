package com.timeforge.service;

import com.timeforge.entity.Task;
import com.timeforge.entity.TimeLog;
import com.timeforge.repository.TaskRepository;
import com.timeforge.repository.TimeLogRepository;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final TaskRepository taskRepository;
    private final TimeLogRepository timeLogRepository;

    public AnalyticsService(TaskRepository taskRepository, TimeLogRepository timeLogRepository) {
        this.taskRepository = taskRepository;
        this.timeLogRepository = timeLogRepository;
    }

    public Map<String, Object> getUserAnalytics(Long userId) {
        List<Task> tasks = taskRepository.findByUserId(userId);
        List<Long> taskIds = tasks.stream().map(Task::getId).collect(Collectors.toList());
        List<TimeLog> logs = timeLogRepository.findByTaskIdIn(taskIds);

        long totalSeconds = 0;
        for (TimeLog log : logs) {
            if (log.getStartTime() != null && log.getEndTime() != null) {
                totalSeconds += Duration.between(log.getStartTime(), log.getEndTime()).getSeconds();
            }
        }

        long completedTasks = tasks.stream().filter(t -> "completed".equalsIgnoreCase(t.getStatus())).count();

        Map<String, Object> analytics = new HashMap<>();
        analytics.put("totalTasks", tasks.size());
        analytics.put("completedTasks", completedTasks);
        analytics.put("totalTimeSpentSeconds", totalSeconds);
        return analytics;
    }
}
