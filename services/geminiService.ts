
import { GoogleGenAI, Type } from "@google/genai";
import { IQQuestion } from '../types';
import { TOTAL_QUESTIONS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateIQTestQuestions = async (): Promise<IQQuestion[]> => {
  const prompt = `Generate ${TOTAL_QUESTIONS} unique IQ test questions. The questions should cover a mix of logical reasoning, numerical patterns, spatial awareness, and verbal ability. Ensure the questions are challenging but solvable. For each question, provide four distinct options, with only one correct answer.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: {
                type: Type.STRING,
                description: "The text of the IQ test question.",
              },
              options: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING,
                },
                description: "An array of four possible answers.",
              },
              correctAnswerIndex: {
                type: Type.INTEGER,
                description: "The 0-based index of the correct answer in the options array.",
              },
            },
            required: ["question", "options", "correctAnswerIndex"],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const questions = JSON.parse(jsonText);
    
    // Basic validation
    if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error("API returned an invalid format for questions.");
    }
    
    return questions as IQQuestion[];

  } catch (error) {
    console.error("Error generating questions from Gemini API:", error);
    throw new Error("Failed to fetch IQ questions from the API.");
  }
};
