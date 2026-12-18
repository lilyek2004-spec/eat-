// EAT! — small server that talks to the Claude API.
// The API key stays here on the server (in Vercel settings), never in the app.
const MODELS = ["claude-sonnet-5-5", "claude-haiku-5-5"];

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: { message: "POST only" } });

  // Passcode so that only you can use your AI budget
  const pass = process.env.APP_PASSCODE || "";
  if (!pass || req.headers["x-passcode"] !== pass) {
    return res.status(401).json({ error: { message: "Wrong passcode" } });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const model = MODELS.includes(body.model) ? body.model : MODELS[0];
  if (!Array.isArray(body.messages) || !body.messages.length) {
    return res.status(400).json({ error: { message: "No messages" } });
  }

  const payload = { model, max_tokens: 2000, messages: body.messages };
  if (body.webSearch) payload.tools = [{ type: "web_search_20250305", name: "web_search", max_uses: 5 }];

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY || "",
        "anthropic-version": "2023-06-01",
        "content-type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(502).json({ error: { message: "Could not reach the AI" } });
  }
};
