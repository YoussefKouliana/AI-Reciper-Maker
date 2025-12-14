import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

// Initialize Gemini
// Note: In a production App Router app, this would be server-side.
// For this SPA demo, we call it client-side but use the env var.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRecipeFromIngredients = async (ingredients: string[]): Promise<Recipe> => {
  if (!process.env.API_KEY) {
    throw new Error("Gemini API Key is missing. Please check your configuration.");
  }

  if (ingredients.length === 0) {
    throw new Error("No ingredients provided.");
  }

  const model = "gemini-2.5-flash";
  const prompt = `
    Create a delicious recipe using these ingredients: ${ingredients.join(", ")}.
    You may assume the user has basic pantry staples (oil, salt, pepper, water, basic spices).
    If the ingredients are random or insufficient for a real meal, be creative but realistic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            servings: { type: Type.NUMBER },
            difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
            time: {
              type: Type.OBJECT,
              properties: {
                prepMinutes: { type: Type.NUMBER },
                cookMinutes: { type: Type.NUMBER },
                totalMinutes: { type: Type.NUMBER },
              },
              required: ["prepMinutes", "cookMinutes", "totalMinutes"],
            },
            providedIngredients: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Ingredients used from the user's provided list"
            },
            staplesOptional: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Pantry staples or optional ingredients added by the chef"
            },
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Step by step cooking instructions"
            },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Helpful cooking tips"
            }
          },
          required: [
            "title",
            "description",
            "servings",
            "difficulty",
            "time",
            "providedIngredients",
            "staplesOptional",
            "steps",
            "tips"
          ]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as Recipe;

  } catch (error) {
    console.error("Recipe generation failed:", error);
    throw error;
  }
};