package com.gitops.reviewer.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class ScanHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String repositoryUrl;

    private LocalDateTime executionTimestamp;

    @Column(columnDefinition = "TEXT")
    private String rawJsonReport;

    public ScanHistory() {
    }

    public ScanHistory(Long id, String repositoryUrl, LocalDateTime executionTimestamp, String rawJsonReport) {
        this.id = id;
        this.repositoryUrl = repositoryUrl;
        this.executionTimestamp = executionTimestamp;
        this.rawJsonReport = rawJsonReport;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRepositoryUrl() {
        return repositoryUrl;
    }

    public void setRepositoryUrl(String repositoryUrl) {
        this.repositoryUrl = repositoryUrl;
    }

    public LocalDateTime getExecutionTimestamp() {
        return executionTimestamp;
    }

    public void setExecutionTimestamp(LocalDateTime executionTimestamp) {
        this.executionTimestamp = executionTimestamp;
    }

    public String getRawJsonReport() {
        return rawJsonReport;
    }

    public void setRawJsonReport(String rawJsonReport) {
        this.rawJsonReport = rawJsonReport;
    }
}
