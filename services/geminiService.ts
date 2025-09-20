
import { GoogleGenAI, Type } from "@google/genai";
import type { VocabularyItem } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const vocabularySchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        english: {
          type: Type.STRING,
          description: "The key vocabulary word in English.",
        },
        vietnamese: {
          type: Type.STRING,
          description: "The Vietnamese translation of the English word.",
        },
        ipa: {
          type: Type.STRING,
          description: "The International Phonetic Alphabet (IPA) transcription of the English word.",
        },
        example: {
          type: Type.STRING,
          description: "A simple and clear example sentence using the English word.",
        },
      },
      required: ["english", "vietnamese", "ipa", "example"],
    },
};

export const generateVocabularyFromText = async (text: string): Promise<VocabularyItem[]> => {
    try {
        const prompt = `
            Based on the following article text, extract between 40 to 60 key vocabulary words that would be useful for an English language learner. For each word, provide its Vietnamese translation, its IPA transcription, and a simple example sentence. Please ensure the example sentences are clear and easy to understand.

            Article Text:
            ---
            ${text}
            ---
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: vocabularySchema,
            },
        });
        
        const jsonString = response.text.trim();
        const vocabularyList: VocabularyItem[] = JSON.parse(jsonString);

        if (!Array.isArray(vocabularyList)) {
            throw new Error("AI response is not in the expected array format.");
        }

        return vocabularyList;

    } catch (error) {
        console.error("Error generating vocabulary:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate vocabulary. ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating vocabulary.");
    }
};
