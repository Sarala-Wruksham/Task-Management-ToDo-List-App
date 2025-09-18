package com.example.springapp.controller;

import com.example.springapp.model.ActivityLog;
import com.example.springapp.service.ActivityLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activity-logs")
public class ActivityLogController {

    @Autowired
    private ActivityLogService activityLogService;

    @GetMapping
    public List<ActivityLog> getAllActivityLogs() {
        return activityLogService.getAllActivityLogs();
    }

    @GetMapping("/user/{userId}")
    public List<ActivityLog> getActivityLogsByUserId(@PathVariable Long userId) {
        return activityLogService.getActivityLogsByUserId(userId);
    }

    @PostMapping
    public ActivityLog createActivityLog(@RequestBody ActivityLog log) {
        return activityLogService.createActivityLog(log);
    }
}
