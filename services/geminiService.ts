
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { GridResponse } from "../types";

export const generateBeadPattern = async (base64Image: string): Promise<GridResponse> => {
  // Initialize GoogleGenAI directly with the environment variable as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        {
          text: "Convert this photo into a 32x32 Chibi bead pattern. Follow all style constraints and return the JSON grid.",
        },
      ],
    },
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          grid: {
            type: Type.ARRAY,
            items: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          bom: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                colorId: { type: Type.STRING },
                count: { type: Type.NUMBER }
              },
              required: ["colorId", "count"]
            }
          },
          description: { type: Type.STRING }
        },
        required: ["grid", "bom", "description"]
      }
    }
  });

  const jsonStr = response.text.trim();
  return JSON.parse(jsonStr) as GridResponse;
};
