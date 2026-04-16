const axios = require("axios");
const env = require("../config/env");
const { createHttpError } = require("../utils/httpError");

async function chatWithOpenAiLike({ prompt }) {
  if (!env.openAiApiKey) throw createHttpError(400, "OPENAI_API_KEY manquante");
  const response = await axios.post(
    `${env.openAiBaseUrl}/chat/completions`,
    { model: env.openAiModel, messages: [{ role: "user", content: prompt }] },
    { headers: { Authorization: `Bearer ${env.openAiApiKey}`, "Content-Type": "application/json" }, timeout: 30000 }
  );
  return {
    ok: true,
    provider: "openai",
    response: response.data?.choices?.[0]?.message?.content || "",
    raw: response.data,
  };
}
module.exports = { chatWithOpenAiLike };
