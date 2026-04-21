package com.example.application.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String stage = "APPLIED";

    private LocalDateTime appliedAt = LocalDateTime.now();

    @ManyToOne
    private Candidate candidate;

    @ManyToOne
    private JobPosting jobPosting;

    public Long getId() { return id; }
    public String getStage() { return stage; }
    public Candidate getCandidate() { return candidate; }
    public JobPosting getJobPosting() { return jobPosting; }

}
