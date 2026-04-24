import { GoogleGenAI } from "@google/genai";
import { UserProfile, PathType } from "../types";

let geminiClient: GoogleGenAI | null = null;

const getGeminiClient = (): GoogleGenAI => {
  if (!geminiClient) {
    const apiKey = "AIzaSyBBdKyBnR7hp7TCK7RRKncjnjFAo7JRMeY";
    geminiClient = new GoogleGenAI({ apiKey });
  }
  return geminiClient;
};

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

  // Fallback to Gemini since OpenRouter key is broken
  let useOpenRouter = false;

  try {
      if (useOpenRouter) {
          const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
              method: "POST",
              headers: {
                  "Authorization": "Bearer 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",
                  "Content-Type": "application/json",
                  "HTTP-Referer": "https://vitawell.app",
                  "X-Title": "VitaWell"
              },
              body: JSON.stringify({
                  model: "deepseek/deepseek-chat",
                  messages: [
                      { role: "system", content: systemInstruction },
                      { role: "user", content: prompt }
                  ]
              })
          });

          if (!response.ok) {
              const err = await response.text();
              throw new Error(`OpenRouter Error: ${response.status} ${err}`);
          }
          const data = await response.json();
          return data.choices[0].message.content || "Извините, мои системы перекалибруются. Пожалуйста, спросите снова.";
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
    const errorMessage = error instanceof Error ? error.message : String(error);
    return `Соединение с нейросетью прервано. Детали ошибки для отладки (APK): ${errorMessage}`;
  }
};