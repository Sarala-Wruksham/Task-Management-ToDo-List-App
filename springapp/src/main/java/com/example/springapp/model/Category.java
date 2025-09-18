package com.example.springapp.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data 
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    @ManyToOne
    private User user;
}
