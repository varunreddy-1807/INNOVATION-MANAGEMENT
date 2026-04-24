package com.timeforge.controller;

import com.timeforge.entity.TimeLog;
import com.timeforge.entity.User;
import com.timeforge.service.TimeLogService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/timelogs")
public class TimeLogController {

    private final TimeLogService timeLogService;

    public TimeLogController(TimeLogService timeLogService) {
        this.timeLogService = timeLogService;
    }

    @PostMapping("/start/{taskId}")
    public ResponseEntity<TimeLog> startTimer(@PathVariable Long taskId, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(timeLogService.startTimer(taskId, user.getId()));
    }

    @PostMapping("/stop/{logId}")
    public ResponseEntity<TimeLog> stopTimer(@PathVariable Long logId, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(timeLogService.stopTimer(logId, user.getId()));
    }
}
