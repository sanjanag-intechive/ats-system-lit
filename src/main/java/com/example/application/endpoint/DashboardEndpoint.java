
        package com.example.application.endpoint;

import com.example.application.dto.DashboardStatsDto;
import com.example.application.repository.JobPostingRepository;
import com.example.application.repository.CandidateRepository;
import com.vaadin.hilla.BrowserCallable;
import com.vaadin.flow.server.auth.AnonymousAllowed;

@BrowserCallable
@AnonymousAllowed
public class DashboardEndpoint {

    private final JobPostingRepository jobRepository;
    private final CandidateRepository candidateRepository;

    public DashboardEndpoint(JobPostingRepository jobRepository,
                             CandidateRepository candidateRepository) {
        this.jobRepository = jobRepository;
        this.candidateRepository = candidateRepository;
    }

    public DashboardStatsDto getStats() {

        DashboardStatsDto dto = new DashboardStatsDto();

        dto.setTotalJobs(jobRepository.count());
        dto.setOpenJobs(jobRepository.count());
        dto.setTotalApplications((int) jobRepository.count());
        dto.setTotalCandidates(candidateRepository.count());

        return dto;
    }
}
