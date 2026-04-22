import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash-lite", 
});

// gemini-3-flash-preview

const getOpenAIAPIResponse = async (message) => {
  try {
    const result = await model.generateContent(message);
    const response = result.response;

    return response.text()?.trim() || null;
  } catch (error) {
    console.error("Gemini API error:", error);
    return null;
  }
};

export default getOpenAIAPIResponse;