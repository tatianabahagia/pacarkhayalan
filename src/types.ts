export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'partner';
  timestamp: Date;
  audioUrl?: string;
  isPlaying?: boolean;
}

export interface ElevenLabsConfig {
  apiKey: string;
  voiceId: string;
  agentId: string;
}