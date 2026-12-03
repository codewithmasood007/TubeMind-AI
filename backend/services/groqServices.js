import { env } from "../config/env.js";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function generateGroqResponse({
  systemPrompt,
  userPrompt,
  temperature = 0.2,
  maxTokens = 1000,
}) {
  if (!systemPrompt || !userPrompt) {
    throw new Error("systemPrompt and userPrompt are required.");
  }

  const response = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.groqApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: env.groqModel,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature,
      max_completion_tokens: Math.max(maxTokens, 1000),
      include_reasoning: false,
      reasoning_effort: "low",
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    const message = data?.error?.message || "Groq API request failed.";

    throw new Error(`Groq API error (${response.status}): ${message}`);
  }

  const choice = data?.choices?.[0];
  const content = choice?.message?.content;

  if (typeof content !== "string" || !content.trim()) {
    console.error("Groq response diagnostics:", {
      finishReason: choice?.finish_reason,
      usage: data?.usage,
      hasMessage: Boolean(choice?.message),
    });

    throw new Error(
      "Groq returned no text. Check the response diagnostics above.",
    );
  }

  return content.trim();
}
