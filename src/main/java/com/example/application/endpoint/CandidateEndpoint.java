        package com.example.application.endpoint;

import com.example.application.dto.CandidateDto;
import com.example.application.services.CandidateService;
import com.vaadin.hilla.BrowserCallable;
import com.vaadin.flow.server.auth.AnonymousAllowed;

import java.util.List;

@BrowserCallable
@AnonymousAllowed
public class CandidateEndpoint {

    private final CandidateService service;

    public CandidateEndpoint(CandidateService service) {
        this.service = service;
    }

    public List<CandidateDto> getAllCandidates() {
        return service.getAllCandidates();
    }

    public CandidateDto createCandidate(CandidateDto dto) {
        return service.createCandidate(dto);
    }
}

