import React from 'react';
import { Heart } from 'lucide-react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-lg border border-pink-100 flex items-center space-x-2">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
        <Heart className="w-4 h-4 text-pink-500 animate-pulse" />
      </div>
    </div>
  );
};