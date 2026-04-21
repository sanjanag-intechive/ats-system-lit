package com.example.application.dto;

public class CreateJobRequest {

    private String clientName;
    private String title;
    private String department;
    private String location;
    private String type;
    private String experience;
    private String joiningPeriod;
    private String skills;
    private String minExperience;
    private String description;
    private String requirements;
    private String salaryRange;

    public String getClientName() { return clientName; }
    public String getTitle() { return title; }
    public String getDepartment() { return department; }
    public String getLocation() { return location; }
    public String getType() { return type; }
    public String getExperience() { return experience; }
    public String getJoiningPeriod() { return joiningPeriod; }
    public String getSkills() { return skills; }
    public String getMinExperience() { return minExperience; }
    public String getDescription() { return description; }
    public String getRequirements() { return requirements; }
    public String getSalaryRange() { return salaryRange; }

    public void setClientName(String clientName) { this.clientName = clientName; }
    public void setTitle(String title) { this.title = title; }
    public void setDepartment(String department) { this.department = department; }
    public void setLocation(String location) { this.location = location; }
    public void setType(String type) { this.type = type; }
    public void setExperience(String experience) { this.experience = experience; }
    public void setJoiningPeriod(String joiningPeriod) { this.joiningPeriod = joiningPeriod; }
    public void setSkills(String skills) { this.skills = skills; }
    public void setMinExperience(String minExperience) { this.minExperience = minExperience; }
    public void setDescription(String description) { this.description = description; }
    public void setRequirements(String requirements) { this.requirements = requirements; }
    public void setSalaryRange(String salaryRange) { this.salaryRange = salaryRange; }
}
