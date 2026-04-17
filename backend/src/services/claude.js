const axios = require("axios")

async function generateText(prompt, maxTokens = 800) {
  try {
    const res = await axios.post(
      "https://api.anthropic.com/v1/messages",
      {
        model: "claude-haiku-4-5",
        max_tokens: maxTokens,
        temperature: 0.3,
        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      },
      {
        headers: {
          "x-api-key": process.env.ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01"
        }
      }
    )

    return res.data.content[0].text
  } catch (err) {
    return "Erreur génération IA - contenu par défaut"
  }
}

module.exports = {
  generateText
}