
        package com.example.application.services;

import com.example.application.dto.CandidateDto;
import com.example.application.model.Candidate;
import com.example.application.repository.CandidateRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CandidateService {

    private final CandidateRepository repository;

    public CandidateService(CandidateRepository repository) {
        this.repository = repository;
    }

    public List<CandidateDto> getAllCandidates() {
        return repository.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public CandidateDto createCandidate(CandidateDto dto) {
        Candidate c = new Candidate();

        c.setFullName(dto.getFullName());
        c.setEmail(dto.getEmail());
        c.setPhone(dto.getPhone());
        c.setPosition(dto.getPosition());
        c.setStatus(dto.getStatus());

        return toDto(repository.save(c));
    }

    private CandidateDto toDto(Candidate c) {
        CandidateDto dto = new CandidateDto();

        dto.setId(c.getId());
        dto.setFullName(c.getFullName());
        dto.setEmail(c.getEmail());
        dto.setPhone(c.getPhone());
        dto.setPosition(c.getPosition());
        dto.setStatus(c.getStatus());

        return dto;
    }
}

