package com.example.application.endpoint;

import com.example.application.dto.ApplicationDto;
import com.example.application.service.ApplicationService;
import com.vaadin.hilla.BrowserCallable;
import jakarta.annotation.security.PermitAll;

import java.util.List;

@BrowserCallable
@PermitAll
public class ApplicationEndpoint {

    private final ApplicationService applicationService;

    public ApplicationEndpoint(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    public List<ApplicationDto> getAllApplications() {
        return applicationService.getAllApplications();
    }


}
