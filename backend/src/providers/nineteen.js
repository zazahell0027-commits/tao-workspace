const axios = require("axios");
const env = require("../config/env");
const { createHttpError } = require("../utils/httpError");

async function chatWithNineteen({ prompt }) {
  if (!env.nineteenApiKey) throw createHttpError(400, "NINETEEN_API_KEY manquante");
  const response = await axios.post(
    "https://api.nineteen.ai/v1/chat/completions",
    { model: "default", messages: [{ role: "user", content: prompt }] },
    { headers: { Authorization: `Bearer ${env.nineteenApiKey}`, "Content-Type": "application/json" }, timeout: 30000 }
  );
  return {
    ok: true,
    provider: "nineteen",
    response: response.data?.choices?.[0]?.message?.content || response.data?.output || "",
    raw: response.data,
  };
}
module.exports = { chatWithNineteen };
