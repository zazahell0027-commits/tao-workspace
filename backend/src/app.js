const express = require("express");
const cors = require("cors");
const env = require("./config/env");
const healthRoute = require("./routes/health");
const subnetsRoute = require("./routes/subnets");
const chatRoute = require("./routes/chat");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/", healthRoute);
app.use("/api/subnets", subnetsRoute);
app.use("/api/chat", chatRoute);
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({ ok: false, error: error.message || "Internal Server Error", details: error.details || null });
});
app.listen(env.port, () => console.log(`Server running on http://localhost:${env.port}`));
const express = require("express");
const cors = require("cors");

const env = require("./config/env");
const healthRoute = require("./routes/health");
const subnetsRoute = require("./routes/subnets");
const chatRoute = require("./routes/chat");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", healthRoute);
app.use("/api/subnets", subnetsRoute);
app.use("/api/chat", chatRoute);

app.use((error, req, res, next) => {
  res.status(error.status || 500).json({
    ok: false,
    error: error.message || "Internal Server Error",
    details: error.details || null,
  });
});

app.listen(env.port, () => {
  console.log(`Server running on http://localhost:${env.port}`);
});