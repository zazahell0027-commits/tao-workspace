const env = require("../config/env");
const { createHttpError } = require("../utils/httpError");
const { chatWithNineteen } = require("../providers/nineteen");
const { chatWithOpenAiLike } = require("../providers/openaiLike");

async function chatWithMock({ prompt }) {
  return { ok: true, provider: "mock", response: `Réponse mock pour: ${prompt}`, raw: null };
}

async function runChat({ prompt, provider }) {
  if (!prompt || !prompt.trim()) throw createHttpError(400, "Prompt requis");
  const selectedProvider = provider || env.defaultProvider || "mock";
  if (selectedProvider === "mock") return chatWithMock({ prompt });
  if (selectedProvider === "nineteen") return chatWithNineteen({ prompt });
  if (selectedProvider === "openai") return chatWithOpenAiLike({ prompt });
  throw createHttpError(400, `Provider inconnu: ${selectedProvider}`);
}
module.exports = { runChat };
