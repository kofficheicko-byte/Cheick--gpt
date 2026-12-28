
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Méthode non autorisée"
    });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "La clé API n'est pas configurée."
    });
  }

  try {
    const messages = req.body?.messages;

    if (!Array.isArray(messages)) {
      return res.status(400).json({
        error: "Messages invalides"
      });
    }

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-6.2-sol",
          instructions: "Tu es CheickGPT, un assistant intelligent, utile et précis. Réponds en français par défaut.",
          input: messages
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(502).json({
        error: "Erreur du service IA."
      });
    }

    return res.status(200).json({
      reply: data.output_text || "Je n'ai pas de réponse."
    });

  } catch (error) {
    return res.status(500).json({
      error: "Erreur interne du serveur."
    });
  }
}
