package com.timeforge.controller;

import com.timeforge.entity.Task;
import com.timeforge.entity.User;
import com.timeforge.service.TaskService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @PostMapping
    public ResponseEntity<Task> createTask(@RequestBody Task task, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(taskService.createTask(task, user.getId()));
    }

    @GetMapping
    public ResponseEntity<List<Task>> getTasksByUser(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(taskService.getTasksByUser(user.getId()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(@PathVariable Long id, @RequestBody Task task, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(taskService.updateTask(id, task, user.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id, @AuthenticationPrincipal User user) {
        taskService.deleteTask(id, user.getId());
        return ResponseEntity.ok().build();
    }
}
