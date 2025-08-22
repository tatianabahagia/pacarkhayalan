import React, { useState, KeyboardEvent } from 'react';
import { Send, Mic, MicOff, Loader } from 'lucide-react';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  onVoiceMessage: (transcript: string) => void;
  disabled?: boolean;
  isRecording?: boolean;
  isProcessingVoice?: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
}

export const MessageInput: React.FC<MessageInputProps> = ({ 
  onSendMessage, 
  onVoiceMessage,
  disabled,
  isRecording,
  isProcessingVoice,
  onStartRecording,
  onStopRecording
}) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleMicClick = () => {
    if (isRecording) {
      onStopRecording();
    } else {
      onStartRecording();
    }
  };
  return (
    <div className="bg-white border-t border-pink-100 p-4">
      <div className="flex items-center space-x-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={isRecording ? "Sedang merekam..." : isProcessingVoice ? "Memproses suara..." : "Ketik pesan untuk sayangku... 💕"}
            disabled={disabled || isRecording || isProcessingVoice}
            className="w-full px-4 py-3 bg-gray-50 border border-pink-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent transition-all duration-200 pr-12"
          />
          <button
            onClick={handleMicClick}
            disabled={disabled}
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 cursor-pointer transition-all duration-200 ${
              isRecording 
                ? 'text-red-500 animate-pulse' 
                : isProcessingVoice 
                  ? 'text-blue-500' 
                  : 'text-pink-400 hover:text-pink-600'
            }`}
          >
            {isProcessingVoice ? (
              <Loader className="w-5 h-5 animate-spin" />
            ) : isRecording ? (
              <MicOff className="w-5 h-5" />
            ) : (
              <Mic className="w-5 h-5" />
            )}
          </button>
        </div>
        
        <button
          onClick={handleSend}
          disabled={!message.trim() || disabled || isRecording || isProcessingVoice}
          className="p-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full hover:from-pink-600 hover:to-rose-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
      
      {isRecording && (
        <div className="mt-3 flex items-center justify-center">
          <div className="bg-red-50 border border-red-200 rounded-full px-4 py-2 flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-red-600 font-medium">Sedang merekam... Tekan mic lagi untuk berhenti</span>
          </div>
        </div>
      )}
      
      {isProcessingVoice && (
        <div className="mt-3 flex items-center justify-center">
          <div className="bg-blue-50 border border-blue-200 rounded-full px-4 py-2 flex items-center space-x-2">
            <Loader className="w-4 h-4 text-blue-500 animate-spin" />
            <span className="text-sm text-blue-600 font-medium">Memproses suara kamu sayang...</span>
          </div>
        </div>
      )}
    </div>
  );
};