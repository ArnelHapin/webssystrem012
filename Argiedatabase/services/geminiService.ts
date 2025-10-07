
import { GoogleGenAI, Type } from "@google/genai";
import type { PieChartData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFunFacts = async (chartTitle: string, chartData: PieChartData[]): Promise<string[]> => {
  if (!chartData || chartData.length === 0) {
    return []; // Return empty array if there's no data to analyze
  }
  
  try {
    const dataSummary = JSON.stringify(chartData);

    const prompt = `
      You are a data analyst assistant for an e-commerce dashboard.
      Your task is to analyze the data from a single pie chart titled "${chartTitle}".

      Based on the following data summary from this specific chart, generate exactly 5 insightful and brief facts.
      Frame the facts as if you are interpreting the chart for a business owner.
      Keep each fact to a single, concise sentence.

      Data for "${chartTitle}":
      ${dataSummary}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            facts: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
                description: "An interesting fact derived from the pie chart data."
              },
              description: "An array of 5 insightful facts."
            }
          },
          required: ["facts"]
        }
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);

    if (result && Array.isArray(result.facts)) {
      return result.facts.slice(0, 5); // Ensure exactly 5 facts are returned
    } else {
      throw new Error("Invalid JSON response structure from Gemini API.");
    }
  } catch (error) {
    console.error(`Error calling Gemini API for chart "${chartTitle}":`, error);
    throw new Error(`Failed to generate insights for ${chartTitle}.`);
  }
};
