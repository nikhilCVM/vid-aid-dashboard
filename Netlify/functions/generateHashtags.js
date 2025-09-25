import { GoogleGenerativeAI } from "@google/generative-ai";

export async function handler(event) {
  try {
    const { topic } = JSON.parse(event.body);
    if (!topic) {
      return { statusCode: 400, body: JSON.stringify({ error: "Topic is required" }) };
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });

    const prompt = `Generate 10-15 trending, SEO-friendly YouTube hashtags for a video about "${topic}". Return only hashtags separated by commas or newlines, no extra explanation.`;

    const result = await model.generateContent(prompt);
    const rawText = result.response.text();

    console.log("Raw Gemini response:", rawText);

    // Normalize and clean the hashtags into an array
    const hashtags = rawText
      .replace(/\n/g, ',')       // replace newlines with commas
      .split(',')                // split by comma
      .map(tag => tag.trim())    // trim spaces
      .filter(tag => tag.startsWith('#')); // optional: only keep valid hashtags

    return {
      statusCode: 200,
      body: JSON.stringify({ hashtags }),
    };
  } catch (error) {
    console.error("Hashtag generation error:", error);
    return { statusCode: 500, body: JSON.stringify({ error: error.message || "Internal Server Error" }) };
  }
}
