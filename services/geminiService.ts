
import { GoogleGenAI, GenerateContentResponse, Chat } from '@google/genai';
import { SYLLABUS_CONTEXT } from '../constants';
import { ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generationConfig = {
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
};

const safetySettings = [
    {
        category: "HARM_CATEGORY_HARASSMENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
    },
    {
        category: "HARM_CATEGORY_HATE_SPEECH",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
    },
    {
        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
    },
    {
        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold: "BLOCK_MEDIUM_AND_ABOVE",
    },
];

export const generateExplanation = async (topicTitle: string): Promise<string> => {
  try {
    const prompt = `
      You are an expert university professor teaching a course on "Simulation and Modeling".
      Your student has selected the topic "${topicTitle}" from the syllabus.
      Based on the full course syllabus provided below, generate a comprehensive and clear explanation for this topic.

      The explanation should include:
      1.  **Overview**: A concise introduction to the topic.
      2.  **Key Concepts**: Define the main terms and ideas.
      3.  **Formulas/Methods**: If applicable, present relevant formulas or describe the methods involved.
      4.  **Practical Example**: Provide a simple, step-by-step numerical or conceptual example to illustrate the topic.
      5.  **Relevance**: Briefly explain why this topic is important in the context of simulation and modeling.

      Keep the language accessible to an undergraduate computer science student. Format the response using Markdown for readability (e.g., use headings, bullet points, and code blocks for formulas).

      ---
      FULL SYLLABUS CONTEXT:
      ${SYLLABUS_CONTEXT}
      ---
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: generationConfig,
      safetySettings: safetySettings
    });

    return response.text;
  } catch (error) {
    console.error("Error generating explanation:", error);
    return "Sorry, I encountered an error while generating the explanation. Please try again.";
  }
};

const chat: Chat = ai.chats.create({
  model: 'gemini-2.5-flash',
  config: generationConfig,
  safetySettings: safetySettings,
});

export const getChatResponse = async (
  prompt: string,
  history: ChatMessage[]
): Promise<string> => {
  try {
    // We only send the last few messages to keep the context relevant and token count low
    const recentHistory = history.slice(-6); 
    
    // Construct a single prompt with history and syllabus context
    const fullPrompt = `
      System instruction: You are an expert AI tutor for a course on "Simulation and Modeling". Your knowledge base is the official course syllabus. Answer the user's questions clearly, concisely, and accurately based on this syllabus. If a question is outside the scope of the syllabus, gently guide the user back to relevant topics.

      Syllabus Context:
      ---
      ${SYLLABUS_CONTEXT}
      ---
      
      Conversation History:
      ${recentHistory.map(msg => `${msg.role}: ${msg.parts}`).join('\n')}

      New User Question: ${prompt}
    `;

    const response: GenerateContentResponse = await chat.sendMessage({ message: fullPrompt });
    return response.text;

  } catch (error) {
    console.error("Error getting chat response:", error);
    return "Sorry, I'm having trouble connecting to my knowledge base. Please try again in a moment.";
  }
};
