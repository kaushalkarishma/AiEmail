package com.email.writer.app;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class EmailGeneratorService {

    // WebClient
    private final WebClient webClient = WebClient.create();

    @Value("${gemini.api.url}")
    private String geminiApiUrl;

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    public String generateEmailReply(EmailRequest emailRequest) {

        String prompt = buildPrompt(emailRequest);

        Map<String, Object> requestBody = Map.of(
                "contents", new Object[]{
                        Map.of("parts", new Object[]{
                                Map.of("text", prompt)
                        })
                }
        );

        String response = webClient.post()
                .uri(geminiApiUrl)
                .header("Content-Type", "application/json")
                .header("x-goog-api-key", geminiApiKey)
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        return extractResponseContent(response);
    }

    private String extractResponseContent(String response) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode rootNode = mapper.readTree(response);

            return rootNode.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();

        } catch (Exception e) {
            return "Error generating email reply.";
        }
    }

    // 🔥 MAIN FIX HERE
    private String buildPrompt(EmailRequest emailRequest) {

        String tone = (emailRequest.getTone() != null && !emailRequest.getTone().isEmpty())
                ? emailRequest.getTone()
                : "professional";

        return """
You are an AI email writing assistant.

Task:
Rewrite the following email into a %s, polished, confident, and professional email.

Strict Rules:
- Do NOT say the original email is missing
- Do NOT ask for more context
- Do NOT provide explanations, options, or templates
- Do NOT mention AI or instructions
- ONLY return the final rewritten email content
- Keep it natural, impressive, and human-like

Email to rewrite:
\"\"\"
%s
\"\"\"
""".formatted(tone, emailRequest.getEmailContent());
    }
}
