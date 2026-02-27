// src/utils/claudeVision.js

const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const API_KEY = import.meta.env.VITE_CLAUDE_API_KEY;

export async function analyzeWasteImage(base64Image) {
  const response = await fetch(CLAUDE_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-opus-4-6",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "image",
              source: {
                type: "base64",
                media_type: "image/jpeg",
                data: base64Image,
              },
            },
            {
              type: "text",
              text: `Analyze this image for waste/garbage items. 
              Respond ONLY in this exact JSON format:
              {
                "items": [
                  {
                    "name": "item name",
                    "category": "Recyclable | Organic | Hazardous | General",
                    "confidence": 85,
                    "disposal": "brief disposal tip"
                  }
                ],
                "summary": "one line overall summary"
              }`,
            },
          ],
        },
      ],
    }),
  });

  const data = await response.json();
  const text = data.content[0].text;

  // Parse JSON from Claude's response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }

  throw new Error("Could not parse Claude response");
}
