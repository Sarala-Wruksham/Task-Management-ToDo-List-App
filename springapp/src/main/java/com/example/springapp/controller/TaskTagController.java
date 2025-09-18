package com.example.springapp.controller;

import com.example.springapp.model.TaskTag;
import com.example.springapp.service.TaskTagService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/task-tags")
public class TaskTagController {

    @Autowired
    private TaskTagService taskTagService;

    @GetMapping
    public List<TaskTag> getAllTaskTags() {
        return taskTagService.getAllTaskTags();
    }

    @GetMapping("/task/{taskId}")
    public List<TaskTag> getTaskTagsByTaskId(@PathVariable Long taskId) {
        return taskTagService.getTaskTagsByTaskId(taskId);
    }

    @PostMapping
    public TaskTag createTaskTag(@RequestBody TaskTag taskTag) {
        return taskTagService.createTaskTag(taskTag);
    }
}
