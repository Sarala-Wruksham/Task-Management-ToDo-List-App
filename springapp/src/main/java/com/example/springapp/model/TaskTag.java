package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class TaskTag {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Task task;

    @ManyToOne
    private Tag tag;

}
