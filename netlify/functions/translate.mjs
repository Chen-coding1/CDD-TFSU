function buildPrompt(text, domain, tone) {
  return `请将以下文本翻译成中文。\n领域：${domain}\n风格：${tone}\n要求：准确、自然、术语一致，适合翻译课堂展示。\n\n原文：${text}`;
}

function estimateMetrics(text) {
  const lower = text.toLowerCase();
  const glossaryTerms = [
    "translation memory",
    "parallel corpus",
    "real-time subtitle",
    "conference interpreting",
    "terminology management",
    "localization"
  ];

  const glossaryHits = glossaryTerms.filter(item => lower.includes(item)).length;
  return {
    glossaryHits,
    tmScore: `${Math.min(96, 40 + glossaryHits * 12)}%`,
    strategy: "LLM"
  };
}

export default async (request) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const apiKey = process.env.LLM_API_KEY;
  const baseUrl = (process.env.LLM_BASE_URL || "https://api.deepseek.com").replace(/\/$/, "");
  const model = process.env.LLM_MODEL || "deepseek-chat";

  if (!apiKey) {
    return Response.json(
      { error: "Missing LLM_API_KEY environment variable" },
      { status: 500 }
    );
  }

  try {
    const { text, domain = "academic", tone = "formal" } = await request.json();
    if (!text || !String(text).trim()) {
      return Response.json({ error: "Text is required" }, { status: 400 });
    }

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content: "你是专业翻译助手。请输出高质量中文译文，优先保证准确、书面表达和术语一致。"
          },
          {
            role: "user",
            content: buildPrompt(String(text).trim(), domain, tone)
          }
        ]
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || `Upstream request failed: HTTP ${response.status}` },
        { status: response.status }
      );
    }

    const translation = data.choices?.[0]?.message?.content?.trim();
    if (!translation) {
      return Response.json({ error: "No translation returned from model" }, { status: 502 });
    }

    return Response.json({
      translation,
      engine: model,
      metrics: estimateMetrics(String(text))
    });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown server error" },
      { status: 500 }
    );
  }
};
