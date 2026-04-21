        package com.example.application.services;

import com.example.application.dto.CreateJobRequest;
import com.example.application.dto.JobDto;
import com.example.application.model.JobPosting;
import com.example.application.repository.JobPostingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    private final JobPostingRepository repository;

    public JobService(JobPostingRepository repository) {
        this.repository = repository;
    }

    public List<JobDto> getAllJobs() {
        return repository.findAll()
                .stream()
                .map(this::mapToDto)
                .toList();
    }

    public JobDto createJob(CreateJobRequest request) {
        JobPosting job = new JobPosting();

        job.setTitle(request.getTitle());
        job.setDepartment(request.getDepartment());
        job.setLocation(request.getLocation());
        job.setStatus("OPEN");

        JobPosting saved = repository.save(job);

        return mapToDto(saved);
    }

    public JobDto updateJob(Long id, CreateJobRequest request) {
        JobPosting job = repository.findById(id).orElseThrow();

        job.setTitle(request.getTitle());
        job.setDepartment(request.getDepartment());
        job.setLocation(request.getLocation());

        JobPosting saved = repository.save(job);

        return mapToDto(saved);
    }

    public void deleteJob(Long id) {
        repository.deleteById(id);
    }

    private JobDto mapToDto(JobPosting job) {
        JobDto dto = new JobDto();

        dto.setId(job.getId());
        dto.setTitle(job.getTitle());
        dto.setDepartment(job.getDepartment());
        dto.setLocation(job.getLocation());
        dto.setStatus(job.getStatus());

        return dto;
    }
}
