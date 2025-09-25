import { GoogleGenerativeAI } from "@google/generative-ai";

export async function handler(event) {
  const { topic } = JSON.parse(event.body);

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });

  const prompt = `You are an expert YouTube content creator.
Write a highly engaging, SEO-friendly YouTube video description for the topic: "${topic}".
Include:
- A strong hook in the first sentence to grab attention.
- A 2–3 sentence summary of the video content.
- Relevant keywords naturally placed for SEO.
- A call-to-action encouraging viewers to like, comment, and subscribe.
Keep it within 150–200 words. Return only the description as plain text.
`;

  const result = await model.generateContent(prompt);


  return {
    statusCode: 200,
    body: JSON.stringify({ script: result.response.text() })
  };
}
