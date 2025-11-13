
import { GoogleGenAI, Type } from "@google/genai";
import type { Example } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a check for development, but the final code assumes API_KEY is set.
  console.warn("API_KEY is not set in environment variables. Gemini features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const exampleSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A catchy, real-world title for the example."
    },
    story: {
      type: Type.STRING,
      description: "A short, simple story or analogy that illustrates the concept."
    },
    explanation: {
      type: Type.STRING,
      description: "A clear, concise explanation of how the story relates to the concept."
    },
    interactiveDemo: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: "A title for a hypothetical interactive demo." },
        description: { type: Type.STRING, description: "A description of what the interactive demo would do." },
      },
      required: ['title', 'description']
    },
    quiz: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING, description: "A multiple-choice question to test understanding." },
        options: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "An array of 4 strings representing the multiple choice options."
        },
        correctAnswer: { type: Type.STRING, description: "The correct answer from the options array." },
      },
      required: ['question', 'options', 'correctAnswer']
    },
  },
  required: ['title', 'story', 'explanation', 'interactiveDemo', 'quiz']
};

export const generateExampleForConcept = async (conceptName: string): Promise<Omit<Example, 'id'>> => {
  try {
    const prompt = `Generate a new, simple, and distinct real-world example for the concept of '${conceptName}'.
    The example should be easy for a beginner to understand. Avoid repeating common examples.
    Provide a title, a short story, an explanation, an interactive demo description, and a simple quiz question with 4 options and the correct answer.
    Format the response as a single JSON object that strictly follows the provided schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: exampleSchema,
      },
    });
    
    const jsonString = response.text.trim();
    const generatedExample = JSON.parse(jsonString);

    // Basic validation
    if (
      !generatedExample.title || 
      !generatedExample.story || 
      !generatedExample.quiz.options || 
      generatedExample.quiz.options.length < 2 // Ensure at least 2 options
    ) {
      throw new Error("Generated example has an invalid structure.");
    }

    return generatedExample;

  } catch (error) {
    console.error("Error generating example with Gemini:", error);
    throw new Error("Failed to generate a new example. Please try again.");
  }
};
