package com.gitops.reviewer.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.Map;
import java.util.HashMap;

@Service
public class OllamaService {

    private final RestTemplate restTemplate;

    @Autowired
    public OllamaService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public String analyzeCode(String codeSnippet) {
        String ollamaUrl = "http://localhost:11434/api/generate";

        String systemPrompt = "You are an expert, highly critical AI code reviewer. " +
                "Analyze the provided code snippet for security flaws, syntax issues, and performance bottlenecks. " +
                "You MUST return the response STRICTLY as a JSON object with the following schema: " +
                "{\"securityFlaws\": [\"issue1\"], \"syntaxIssues\": [\"issue2\"], \"performanceBottlenecks\": [\"issue3\"]}. " +
                "Do not include any other text or markdown formatting outside of the JSON object.";

        Map<String, Object> payload = new HashMap<>();
        payload.put("model", "qwen2.5-coder:1.5b");
        payload.put("prompt", codeSnippet);
        payload.put("system", systemPrompt);
        payload.put("stream", false);
        payload.put("format", "json");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(payload, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(ollamaUrl, request, Map.class);
            if (response.getBody() != null && response.getBody().containsKey("response")) {
                return (String) response.getBody().get("response");
            }
        } catch (Exception e) {
            // Log error in a real app, returning empty JSON schema for now on failure
            return "{\"securityFlaws\": [], \"syntaxIssues\": [], \"performanceBottlenecks\": [], \"error\": \"Failed to connect to Ollama\"}";
        }
        return "{}";
    }
}
