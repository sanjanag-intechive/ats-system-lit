package com.example.application.dto;

public class JobDto {

    private Long id;
    private String title;
    private String department;
    private String location;
    private String type;
    private String description;
    private String requirements;
    private String salaryRange;
    private String status;

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDepartment() { return department; }
    public String getLocation() { return location; }
    public String getType() { return type; }
    public String getDescription() { return description; }
    public String getRequirements() { return requirements; }
    public String getSalaryRange() { return salaryRange; }
    public String getStatus() { return status; }

    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDepartment(String department) { this.department = department; }
    public void setLocation(String location) { this.location = location; }
    public void setType(String type) { this.type = type; }
    public void setDescription(String description) { this.description = description; }
    public void setRequirements(String requirements) { this.requirements = requirements; }
    public void setSalaryRange(String salaryRange) { this.salaryRange = salaryRange; }
    public void setStatus(String status) { this.status = status; }
}
