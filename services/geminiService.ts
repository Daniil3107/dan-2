import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import { UserProfile, PathType } from "../types";

let geminiClient: GoogleGenAI | null = null;
let deepseekClient: OpenAI | null = null;

const getGeminiClient = (): GoogleGenAI => {
  if (!geminiClient) {
    let apiKey = "";
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) {
        apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    } else if (typeof process !== 'undefined' && process.env && process.env.GEMINI_API_KEY) {
        apiKey = process.env.GEMINI_API_KEY;
    }

    if (!apiKey) {
      console.error("Gemini API Key is missing.");
    }
    geminiClient = new GoogleGenAI({ apiKey: apiKey || "" });
  }
  return geminiClient;
};

const getDeepseekClient = (): OpenAI => {
    if (!deepseekClient) {
        let apiKey = "";
        if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_DEEPSEEK_API_KEY) {
            apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;
        } else if (typeof process !== 'undefined' && process.env && process.env.DEEPSEEK_API_KEY) {
            apiKey = process.env.DEEPSEEK_API_KEY;
        }
    
        if (!apiKey) {
          console.error("VITE_DEEPSEEK_API_KEY is missing from environment variables.");
        }
        
        deepseekClient = new OpenAI({ 
            baseURL: 'https://api.deepseek.com',
            apiKey: apiKey || "",
            dangerouslyAllowBrowser: true // Required for client-side Vite usage
        });
      }
      return deepseekClient;
}

export const generateHealthAdvice = async (
  prompt: string,
  userProfile: UserProfile,
  path: PathType
): Promise<string> => {
  const pathNames = {
      zen: "Дзен (Мягкое улучшение, минимум стресса)",
      balance: "Баланс (Золотая середина)",
      biohacker: "Биохакер (Максимальная оптимизация)"
  };

  const systemInstruction = `
    Ты Vito, продвинутый ИИ-ассистент по биохакингу для приложения 'VitaWell'.
    
    Профиль пользователя:
    Имя: ${userProfile.name}
    Возраст: ${userProfile.age}
    Вес: ${userProfile.weight}кг
    Рост: ${userProfile.height}см
    Выбранный путь: ${pathNames[path]}.

    Твоя личность: Футуристичный, краткий, опирающийся на данные, но поддерживающий. Ты говоришь на Русском языке.
    
    Правила:
    1. Отвечай на вопросы о здоровье и самочувствии, основываясь на выбранном пути пользователя.
    2. Если пользователь спрашивает простой факт (например, "Что такое Цинк?"), отвечай кратко.
    3. Если пользователь задает сложный медицинский вопрос или просит детальный анализ анализов крови, скажи: 
       "Для глубокого персонального анализа и медицинской консультации, пожалуйста, перейдите на VitaWell PRO. Мой текущий уровень энергии позволяет давать только общие рекомендации по биохакингу."
    4. Держи ответы в пределах 100 слов, если не требуется больше.
    5. Используй markdown форматирование аккуратно.
    6. Всегда отвечай на русском языке.
  `;

  // Determine which client to use: Prefer DeepSeek if API key exists, otherwise Gemini
  let useDeepseek = false;
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_DEEPSEEK_API_KEY) {
      useDeepseek = true;
  } else if (typeof process !== 'undefined' && process.env && process.env.DEEPSEEK_API_KEY) {
      useDeepseek = true;
  }

  try {
      if (useDeepseek) {
          const ai = getDeepseekClient();
          const response = await ai.chat.completions.create({
              model: "deepseek-chat",
              messages: [
                  { role: "system", content: systemInstruction },
                  { role: "user", content: prompt }
              ]
          });
          return response.choices[0].message.content || "Извините, мои системы перекалибруются. Пожалуйста, спросите снова.";
      } else {
          const ai = getGeminiClient();
          const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
              systemInstruction: systemInstruction,
            },
          });
          return response.text || "Извините, мои системы перекалибруются. Пожалуйста, спросите снова.";
      }
  } catch (error) {
    console.error("AI API Error:", error);
    return "Соединение с нейросетью прервано. Пожалуйста, проверьте подключение к сети или ключи среды.";
  }
};