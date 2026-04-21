package com.example.application.service;

import com.example.application.dto.ApplicationDto;
import com.example.application.repository.ApplicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;

    public ApplicationService(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    public List<ApplicationDto> getAllApplications() {
        return applicationRepository.findAll().stream().map(a -> {
            ApplicationDto dto = new ApplicationDto();
            dto.setId(a.getId());
            dto.setStage(a.getStage());
            dto.setCandidateId(a.getCandidate().getId());
            dto.setCandidateName(a.getCandidate().getFullName());
            dto.setJobId(a.getJobPosting().getId());
            dto.setJobTitle(a.getJobPosting().getTitle());
            return dto;
        }).collect(Collectors.toList());
    }

}
