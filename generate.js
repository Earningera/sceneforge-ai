export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const key = process.env.GOROUTER_API_KEY;
  const base = process.env.GOROUTER_BASE_URL || "https://openrouter.ai/api/v1";
  const model = process.env.GOROUTER_MODEL || "openai/gpt-4o-mini";

  if (!key) return res.status(500).json({ error: "GOROUTER_API_KEY is not configured in Vercel." });

  const { idea, genre, tone, length, extra } = req.body || {};
  if (!idea?.trim()) return res.status(400).json({ error: "Please describe a scene." });

  const prompt = `You are a professional screenwriter. Write an original ${genre} movie scene in a ${tone} tone.
User idea: ${idea}
Length: ${length}
${extra || ""}
Format it as a cinematic screenplay with a strong scene title, location/time, action descriptions, character names, dialogue, and a compelling ending or continuation point. Do not mention that you are an AI.`;

  try {
    const response = await fetch(`${base.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.9
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || "GoRouter request failed." });
    }

    const text = data?.choices?.[0]?.message?.content || "";
    const firstLine = text.split("\n").find(x => x.trim()) || "Untitled Scene";
    return res.status(200).json({ title: firstLine.replace(/^#+\s*/, "").slice(0, 100), text });
  } catch {
    return res.status(500).json({ error: "Could not connect to the AI service." });
  }
}