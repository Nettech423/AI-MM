export default async function handler(req, res) {
  const { topic } = req.body;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: `Write TikTok script about ${topic}` }]
    })
  });

  const data = await response.json();
  const full = data.choices[0].message.content;
  const preview = full.split(" ").slice(0,15).join(" ") + "... 🔒";

  res.json({ preview });
}
