
        package com.example.application.endpoint;

import com.example.application.dto.JobDto;
import com.example.application.dto.CreateJobRequest;
import com.example.application.services.JobService;
import com.vaadin.hilla.BrowserCallable;
import jakarta.annotation.security.PermitAll;

import java.util.List;

@BrowserCallable
@PermitAll
public class JobEndpoint {

    private final JobService jobService;

    public JobEndpoint(JobService jobService) {
        this.jobService = jobService;
    }

    public List<JobDto> getAllJobs() {
        return jobService.getAllJobs();
    }

    public JobDto createJob(CreateJobRequest request) {
        return jobService.createJob(request);
    }

    public JobDto updateJob(Long id, CreateJobRequest request) {
        return jobService.updateJob(id, request);
    }

    public void deleteJob(Long id) {
        jobService.deleteJob(id);
    }
}

