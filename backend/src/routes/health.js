const express = require("express");
const router = express.Router();
router.get("/", (req, res) => res.json({ ok: true, message: "TAO Workspace backend is running" }));
router.get("/api/health", (req, res) => res.json({ ok: true, status: "healthy", uptime: process.uptime() }));
module.exports = router;
