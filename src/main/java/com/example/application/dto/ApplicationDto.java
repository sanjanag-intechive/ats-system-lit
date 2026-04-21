package com.example.application.dto;

public class ApplicationDto {

    private Long id;
    private Long candidateId;
    private String candidateName;
    private Long jobId;
    private String jobTitle;
    private String stage;

    public void setId(Long id) { this.id = id; }
    public void setCandidateId(Long candidateId) { this.candidateId = candidateId; }
    public void setCandidateName(String candidateName) { this.candidateName = candidateName; }
    public void setJobId(Long jobId) { this.jobId = jobId; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }
    public void setStage(String stage) { this.stage = stage; }

}
