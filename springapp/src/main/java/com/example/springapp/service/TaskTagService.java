package com.example.springapp.service;

import com.example.springapp.model.TaskTag;
import com.example.springapp.repository.TaskTagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskTagService {

    @Autowired
    private TaskTagRepository taskTagRepository;

    public List<TaskTag> getAllTaskTags() {
        return taskTagRepository.findAll();
    }

    public List<TaskTag> getTaskTagsByTaskId(Long taskId) {
        return taskTagRepository.findByTaskId(taskId);
    }

    public TaskTag createTaskTag(TaskTag taskTag) {
        return taskTagRepository.save(taskTag);
    }
}
