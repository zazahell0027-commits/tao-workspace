const dotenv = require("dotenv");
dotenv.config();

module.exports = {
  port: process.env.PORT || 3001,
  defaultProvider: process.env.DEFAULT_PROVIDER || "mock",
  nineteenApiKey: process.env.NINETEEN_API_KEY || "",
  openAiApiKey: process.env.OPENAI_API_KEY || "",
  openAiBaseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
  openAiModel: process.env.OPENAI_MODEL || "gpt-4o-mini",
};
