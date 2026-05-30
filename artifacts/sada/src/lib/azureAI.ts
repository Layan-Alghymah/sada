/**
 * Azure OpenAI — Sentiment Analysis
 *
 * Calls the Azure OpenAI chat completions endpoint and returns a structured
 * analysis of the provided complaint text.
 *
 * Environment variables (set in artifacts/sada/.env):
 *   VITE_AZURE_ENDPOINT    — Azure resource URL, e.g. https://my.openai.azure.com
 *   VITE_AZURE_API_KEY     — Azure API key
 *   VITE_AZURE_DEPLOYMENT  — Deployment name (default: gpt-4o)
 */

export interface SentimentResult {
  /** Overall sentiment of the text */
  sentiment: "positive" | "negative" | "neutral";
  /** Main topics extracted from the text (high-level categories) */
  topics: string[];
  /** Priority classification (Arabic labels matching app conventions) */
  priority: "حرج" | "متوسط" | "منخفض";
  /** Suggested response / action summary in formal Arabic */
  summary: string;
  /** Specific trigger words/phrases extracted verbatim from the text */
  keywords: string[];
}

const SYSTEM_PROMPT = `أنت محلل مشاعر متخصص في الشكاوى الحكومية العربية لإمارة منطقة الحدود الشمالية.
حلّل نص الشكوى المُرسَل إليك وأرجع JSON صحيحاً بهذا الشكل بالضبط — بدون أي نص خارج JSON:

{
  "sentiment": "positive" | "negative" | "neutral",
  "topics": ["<موضوع رئيسي>", ...],
  "priority": "حرج" | "متوسط" | "منخفض",
  "summary": "<توصية مقترحة أو رد رسمي مختصر بالعربية>",
  "keywords": ["<كلمة أو عبارة مفتاحية من النص>", ...]
}

قواعد التصنيف:
- sentiment:
    positive  → ثناء أو شكر أو رضا
    negative  → شكوى أو مشكلة أو استياء
    neutral   → استفسار أو اقتراح بدون تقييم واضح
- topics: مصفوفة تحتوي على 1–3 مواضيع مستخرجة من النص
    أمثلة: إنارة الشوارع، نظافة الأحياء، حالة الطرق، الخدمات الإلكترونية، رخص البناء، الحدائق والمنتزهات
- priority:
    حرج    → خطر فوري أو مشكلة صحية/أمنية تستدعي تدخلاً عاجلاً
    متوسط  → مشكلة مهمة تحتاج معالجة قريبة
    منخفض  → استفسار أو ملاحظة أو شكوى روتينية
- summary: رسالة رد رسمية مختصرة (2–3 جمل) تُوجَّه للمواطن أو توصية للجهة المختصة
- keywords: مصفوفة من 3–6 كلمات أو عبارات مُستخرجة حرفياً من نص الشكوى (وليس مُولَّدة من رأسك)`;

export async function analyzeSentiment(text: string): Promise<SentimentResult> {
  const endpoint = import.meta.env.VITE_AZURE_ENDPOINT as string | undefined;
  const apiKey = import.meta.env.VITE_AZURE_API_KEY as string | undefined;
  const deployment =
    (import.meta.env.VITE_AZURE_DEPLOYMENT as string | undefined) || "gpt-4o";

  if (!endpoint || !apiKey) {
    throw new Error(
      "Azure OpenAI غير مُهيَّأ. أضف VITE_AZURE_ENDPOINT و VITE_AZURE_API_KEY في ملف .env"
    );
  }

  // Extract only the origin (strip any path the user may have included, e.g. /api/projects/…)
  const origin = new URL(endpoint).origin;
  const url = `${origin}/openai/deployments/${deployment}/chat/completions?api-version=2024-08-01-preview`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: text },
      ],
      max_tokens: 600,
      temperature: 0.1, // low temperature = consistent structured output
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "");
    throw new Error(
      `Azure OpenAI ${response.status} ${response.statusText}${errorBody ? ": " + errorBody : ""}`
    );
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error("استجابة فارغة من Azure OpenAI");
  }

  // Strip optional markdown code fences the model sometimes adds
  const jsonStr = content.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");

  let result: SentimentResult;
  try {
    result = JSON.parse(jsonStr) as SentimentResult;
  } catch {
    throw new Error(`فشل تحليل استجابة النموذج كـ JSON: ${content.slice(0, 120)}`);
  }

  // Basic validation
  const validSentiments = ["positive", "negative", "neutral"];
  const validPriorities = ["حرج", "متوسط", "منخفض"];

  if (!validSentiments.includes(result.sentiment)) {
    throw new Error(`قيمة sentiment غير صالحة: "${result.sentiment}"`);
  }
  if (!validPriorities.includes(result.priority)) {
    throw new Error(`قيمة priority غير صالحة: "${result.priority}"`);
  }
  if (!Array.isArray(result.topics) || result.topics.length === 0) {
    result.topics = ["عام"];
  }
  if (!Array.isArray(result.keywords)) {
    result.keywords = [];
  }

  return result;
}
