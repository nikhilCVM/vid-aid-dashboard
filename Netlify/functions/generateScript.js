import { GoogleGenerativeAI } from "@google/generative-ai";

export async function handler(event) {
  const { topic } = JSON.parse(event.body);

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });

  const prompt = `Generate a detailed YouTube video script about "${topic}". 
  Make it engaging, beginner-friendly, and structured into an intro, main content, 
  and a call to action.`;

  const result = await model.generateContent(prompt);

  return {
    statusCode: 200,
    body: JSON.stringify({ script: result.response.text() })
  };
}
