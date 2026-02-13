
import { GoogleGenAI } from "@google/genai";

export const analyzeGrapeQuality = async (imageBase64: string, variety: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Analisa esta imagem de uvas da casta ${variety} para a Adega Cooperativa de Palmela. 
  Identifica visualmente o estado de maturação, presença de podridão (botrytis), limpeza e uniformidade. 
  Dá um veredito técnico curto e profissional para o fiel do armazém.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: imageBase64 } },
          { text: prompt }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "Erro na análise de IA. Por favor, verifique manualmente.";
  }
};

export const getSmartRecommendations = async (history: any[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const prompt = `Com base no histórico recente de receção de uva: ${JSON.stringify(history.slice(0, 5))}. 
  Gera 3 recomendações rápidas para a gestão da Adega de Palmela hoje (ex: prioridade de prensa, alertas de grau). Curto e direto.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt
    });
    return response.text;
  } catch (error) {
    return "Sem recomendações no momento.";
  }
};
