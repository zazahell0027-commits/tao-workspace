const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const { getSubnets } = require("./services/taostats");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "TAO Workspace backend is running",
  });
});

app.get("/api/subnets", async (req, res) => {
  const result = await getSubnets();

  if (!result.ok) {
    return res.status(500).json(result);
  }

  res.json(result);
});

app.post("/api/chat", (req, res) => {
  const { prompt } = req.body || {};

  res.json({
    ok: true,
    message: "Chat route ready",
    prompt: prompt || "",
    response: "Test response placeholder",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});