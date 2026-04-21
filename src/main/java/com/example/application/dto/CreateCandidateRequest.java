package com.example.application.dto;

public class CreateCandidateRequest {

    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String linkedinUrl;
    private String portfolioUrl;
    private String summary;
    private String source;

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getLinkedinUrl() {
        return linkedinUrl;
    }

    public String getPortfolioUrl() {
        return portfolioUrl;
    }

    public String getSummary() {
        return summary;
    }

    public String getSource() {
        return source;
    }

}
