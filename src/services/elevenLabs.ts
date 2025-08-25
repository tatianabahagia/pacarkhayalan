import { ElevenLabsConfig } from '../types';
import { GeminiService } from './gemini';

const config: ElevenLabsConfig = {
  apiKey: 'sk_4dca0caedd608f07fdf4787e768cfe743b325b85e3c01221',
  voiceId: 'eESTQeTcGUli0jYysKtx',
  agentId: 'agent_9201k38vfrh3fmdtsjqkxzjddm4f'
};

export class ElevenLabsService {
  private static instance: ElevenLabsService;
  private audioCache = new Map<string, string>();

  static getInstance(): ElevenLabsService {
    if (!ElevenLabsService.instance) {
      ElevenLabsService.instance = new ElevenLabsService();
    }
    return ElevenLabsService.instance;
  }

  async speechToText(audioBlob: Blob): Promise<string> {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');
      formData.append('model', 'whisper-1');

      const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${config.apiKey}`,
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Speech-to-text error: ${response.status}`);
      }

      const result = await response.json();
      return result.text || '';
    } catch (error) {
      console.error('Error converting speech to text:', error);
      throw error;
    }
  }

  async conversationalAI(message: string): Promise<string> {
    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/convai/conversation`, {
      }
      )
      return await geminiService.generateResponse(message);
    } catch (error) {
      console.error('Error with Gemini conversational AI:', error);
      
      // Fallback responses if Gemini fails
      const fallbackResponses = [
        'Maaf sayang, aku lagi bingung nih. Tapi aku tetap sayang sama kamu! 💕',
        'Wah, suara kamu bagus banget! Aku senang bisa dengar kamu ngomong 😍',
        'Aku suka banget kalau kamu ngobrol sama aku gini, bikin aku bahagia! ✨'
      ];
      
      return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }
  }

  async textToSpeech(text: string): Promise<string> {
    // Check cache first
    if (this.audioCache.has(text)) {
      return this.audioCache.get(text)!;
    }

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${config.voiceId}`, {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': config.apiKey
        },
        body: JSON.stringify({
          agent_id: config.agentId,
          text: text,
          model_id: "eleven_monolingual_v1",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.5
          },
          user_id: 'user_' + Date.now(),
          session_id: 'session_' + Date.now()
        })
      });

      if (!response.ok) {
        console.error('ElevenLabs API response:', await response.text());
        throw new Error(`Conversational AI error: ${response.status}`);
      }

      const audioBlob = await response.blob();
      return result.audio_response?.text || result.text || 'Maaf sayang, aku tidak mengerti. Bisa ulangi lagi?';
      
      // Cache the result
      this.audioCache.set(text, audioUrl);
      
      return audioUrl;
    } catch (error) {
      console.error('Error generating speech:', error);
      throw error;
    }
  }

  cleanup() {
    // Clean up object URLs to prevent memory leaks
    this.audioCache.forEach(url => URL.revokeObjectURL(url));
    this.audioCache.clear();
  }
}