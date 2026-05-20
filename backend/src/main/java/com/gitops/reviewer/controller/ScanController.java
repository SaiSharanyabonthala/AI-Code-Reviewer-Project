package com.gitops.reviewer.controller;

import com.gitops.reviewer.model.ScanHistory;
import com.gitops.reviewer.repository.ScanHistoryRepository;
import com.gitops.reviewer.service.OllamaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/scan")
@CrossOrigin(origins = "*") // Allow requests from frontend
public class ScanController {

    private final OllamaService ollamaService;

    @Autowired
    public ScanController(OllamaService ollamaService) {
        this.ollamaService = ollamaService;
    }

    @PostMapping("/snippet")
    public ResponseEntity<ScanHistory> scanSnippet(@RequestBody String codeSnippet) {
        // 1. Analyze code via Ollama
        String jsonReport = ollamaService.analyzeCode(codeSnippet);

        // 2. Return scan history directly without saving to DB for now
        ScanHistory history = new ScanHistory();
        history.setId(System.currentTimeMillis()); // mock ID
        history.setRepositoryUrl("local-snippet");
        history.setExecutionTimestamp(LocalDateTime.now());
        history.setRawJsonReport(jsonReport);

        return ResponseEntity.ok(history);
    }
}
