package com.example.application.dto;

import lombok.Data;

@Data
public class InterviewDto {
    private Long id;
    private String interviewerName;
    private String interviewerEmail;
    private String type;
    private String status;
}
