import { GoogleGenAI } from "@google/genai";
import { UserProfile, PathType } from "../types";

let client: GoogleGenAI | null = null;

const getClient = (): GoogleGenAI => {
  if (!client) {
    if (!process.env.GEMINI_API_KEY) {
      console.error("GEMINI_API_KEY is missing from environment variables.");
    }
    client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  }
  return client;
};

export const generateHealthAdvice = async (
  prompt: string,
  userProfile: UserProfile,
  path: PathType
): Promise<string> => {
  const ai = getClient();
  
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

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    return response.text || "Извините, мои системы перекалибруются. Пожалуйста, спросите снова.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Соединение с нейросетью прервано. Пожалуйста, проверьте сеть.";
  }
};