import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { QuizQuestion } from '../types';

let ai: GoogleGenAI | null = null;

const getAiClient = (): GoogleGenAI | null => {
    // Lazy initialization: create the client only when it's first needed.
    if (ai) {
        return ai;
    }
    
    const env = (window as any).process?.env || {};
    const API_KEY = env.API_KEY;

    if (!API_KEY || API_KEY === 'YOUR_GEMINI_API_KEY') {
        console.warn("Gemini API_KEY is not set in env.js. API calls to Gemini will fail.");
        return null;
    }
    
    ai = new GoogleGenAI({ apiKey: API_KEY });
    return ai;
};


const quizQuestionSchema = {
    type: Type.OBJECT,
    properties: {
        question: { type: Type.STRING, description: "La pregunta del quiz." },
        options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Un arreglo de 4 posibles respuestas (opciones)."
        },
        correctAnswer: { type: Type.STRING, description: "La respuesta correcta exacta, que debe coincidir con una de las opciones." },
        explanation: { type: Type.STRING, description: "Una breve explicación de por qué la respuesta es correcta." },
    },
    required: ["question", "options", "correctAnswer", "explanation"],
};

export const generateQuizQuestions = async (topic: string, description: string): Promise<QuizQuestion[]> => {
    const geminiClient = getAiClient();
    if (!geminiClient) {
        console.error("Cannot generate quiz questions because Gemini API key is not configured.");
        return [];
    }

    try {
        const prompt = `
            Basado en el tema de estudio para el examen de admisión de la Universidad de San Carlos de Guatemala, genera 5 preguntas de quiz de opción múltiple.
            El tema es: "${topic}".
            Descripción del tema: "${description}".
            
            Las preguntas deben ser claras, relevantes y diseñadas para un estudiante de secundaria preparándose para la universidad.
            Cada pregunta debe tener 4 opciones de respuesta.
            Asegúrate de que la respuesta correcta esté incluida exactamente en el arreglo de opciones.
            Proporciona una breve explicación para la respuesta correcta.
            El tono debe ser educativo y motivador.
        `;

        const response: GenerateContentResponse = await geminiClient.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        questions: {
                            type: Type.ARRAY,
                            items: quizQuestionSchema,
                        },
                    },
                },
                temperature: 0.7,
            }
        });

        const jsonText = response.text;
        const parsedJson = JSON.parse(jsonText);
        
        if (parsedJson && Array.isArray(parsedJson.questions)) {
            return parsedJson.questions;
        } else {
            console.error("Generated JSON is not in the expected format:", parsedJson);
            return [];
        }

    } catch (error) {
        console.error("Error generating quiz questions with Gemini:", error);
        // You might want to return a set of fallback questions here
        return [];
    }
};