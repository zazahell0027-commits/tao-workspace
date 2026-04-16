const { runChat } = require("../services/chatService");
async function chat(req, res, next) {
  try {
    const { prompt, provider } = req.body || {};
    const startedAt = Date.now();
    const result = await runChat({ prompt, provider });
    res.json({ ...result, meta: { provider: result.provider, durationMs: Date.now() - startedAt } });
  } catch (error) { next(error); }
}
module.exports = { chat };
