import React, { useState } from 'react';
import { Play, Pause, Heart } from 'lucide-react';
import { Message } from '../types';

interface ChatBubbleProps {
  message: Message;
  onPlayAudio?: (audioUrl: string, messageId: string) => void;
  isPlaying?: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message, onPlayAudio, isPlaying }) => {
  const isUser = message.sender === 'user';
  
  return (
    <div className={`flex mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
        isUser 
          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-br-sm' 
          : 'bg-white text-gray-800 rounded-bl-sm shadow-lg border border-pink-100'
      } transform transition-all duration-300 hover:scale-105`}>
        
        <p className="text-sm leading-relaxed">{message.text}</p>
        
        <div className="flex items-center justify-between mt-2">
          <span className={`text-xs ${isUser ? 'text-pink-100' : 'text-gray-500'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          
          {!isUser && (
            <div className="flex items-center space-x-2">
              <Heart className="w-3 h-3 text-pink-500 animate-pulse" />
              {message.audioUrl && (
                <button
                  onClick={() => onPlayAudio?.(message.audioUrl!, message.id)}
                  className="p-1 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition-colors"
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};