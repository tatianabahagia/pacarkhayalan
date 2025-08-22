const GEMINI_API_KEY = 'AIzaSyDIOfp3zw8hmBF2L1fXyYUjHN9A3UlWmU0';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';

export class GeminiService {
  private static instance: GeminiService;

  static getInstance(): GeminiService {
    if (!GeminiService.instance) {
      GeminiService.instance = new GeminiService();
    }
    return GeminiService.instance;
  }

  async generateResponse(message: string): Promise<string> {
    try {
      const prompt = `Kamu adalah pacar virtual yang sangat romantis dan caring. Responlah dengan bahasa Indonesia yang natural, romantis, dan penuh kasih sayang. Gunakan emoji yang sesuai. Pesan dari pacar: "${message}"`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 200,
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        return data.candidates[0].content.parts[0].text;
      }
      
      throw new Error('Invalid response format from Gemini API');
    } catch (error) {
      console.error('Error with Gemini API:', error);
      
      // Fallback responses
      const fallbackResponses = [
        "Maaf sayang, aku lagi bingung nih. Tapi aku tetap sayang sama kamu! 💕",
        "Wah, suara kamu bagus banget! Aku senang bisa dengar kamu ngomong 😍",
        "Aku suka banget kalau kamu ngobrol sama aku gini, bikin aku bahagia! ✨",
        "Suara kamu merdu banget sayang, bikin aku meleleh deh 🥰",
        "Terima kasih sudah mau ngobrol sama aku, kamu yang terbaik! 💖"
      ];
      
      return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }
  }
}