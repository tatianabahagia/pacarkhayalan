import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Volume2 } from 'lucide-react';
import { ChatBubble } from './components/ChatBubble';
import { MessageInput } from './components/MessageInput';
import { TypingIndicator } from './components/TypingIndicator';
import { ElevenLabsService } from './services/elevenLabs';
import { getRandomResponse } from './data/responses';
import { useAudio } from './hooks/useAudio';
import { useVoiceRecording } from './hooks/useVoiceRecording';
import { Message } from './types';

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Halo sayang! Aku senang banget bisa ngobrol sama kamu hari ini 💕',
      sender: 'partner',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { playAudio, currentlyPlaying } = useAudio();
  const { isRecording, isProcessing, setIsProcessing, startRecording, stopRecording } = useVoiceRecording();
  const elevenLabsService = ElevenLabsService.getInstance();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  // Generate audio for initial partner message
  useEffect(() => {
    const generateInitialAudio = async () => {
      try {
        const audioUrl = await elevenLabsService.textToSpeech(messages[0].text);
        setMessages(prev => prev.map(msg => 
          msg.id === '1' ? { ...msg, audioUrl } : msg
        ));
      } catch (error) {
        console.error('Error generating initial audio:', error);
      }
    };

    if (messages.length === 1 && !messages[0].audioUrl) {
      generateInitialAudio();
    }
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(async () => {
      const responseText = getRandomResponse();
      const partnerMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'partner',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, partnerMessage]);
      setIsTyping(false);
      setIsGeneratingAudio(true);

      // Generate audio for partner's response
      try {
        const audioUrl = await elevenLabsService.textToSpeech(responseText);
        setMessages(prev => prev.map(msg => 
          msg.id === partnerMessage.id ? { ...msg, audioUrl } : msg
        ));
        
        // Auto-play the audio
        setTimeout(() => {
          playAudio(audioUrl, partnerMessage.id);
        }, 500);
      } catch (error) {
        console.error('Error generating audio:', error);
      } finally {
        setIsGeneratingAudio(false);
      }
    }, 1000 + Math.random() * 2000);
  };

  const handleVoiceMessage = async (transcript: string) => {
    setIsProcessing(true);
    
    try {
      // Add user message
      const userMessage: Message = {
        id: Date.now().toString(),
        text: transcript,
        sender: 'user',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);
      
      // Get AI response using ElevenLabs conversational AI
      setTimeout(async () => {
        try {
          const aiResponse = await elevenLabsService.conversationalAI(transcript);
          
          const partnerMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: aiResponse,
            sender: 'partner',
            timestamp: new Date()
          };
          
          setMessages(prev => [...prev, partnerMessage]);
          setIsTyping(false);
          setIsGeneratingAudio(true);
          
          // Generate audio for AI response
          const audioUrl = await elevenLabsService.textToSpeech(aiResponse);
          setMessages(prev => prev.map(msg => 
            msg.id === partnerMessage.id ? { ...msg, audioUrl } : msg
          ));
          
          // Auto-play the audio
          setTimeout(() => {
            playAudio(audioUrl, partnerMessage.id);
          }, 500);
        } catch (error) {
          console.error('Error with AI response:', error);
          // Fallback to random response
          const fallbackResponse = "Wah suara kamu bagus banget sayang! Aku senang bisa dengar suara kamu 💕";
          const partnerMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: fallbackResponse,
            sender: 'partner',
            timestamp: new Date()
          };
          
          setMessages(prev => [...prev, partnerMessage]);
          setIsTyping(false);
        } finally {
          setIsGeneratingAudio(false);
        }
      }, 1500);
      
    } catch (error) {
      console.error('Error processing voice message:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStartRecording = async () => {
    await startRecording();
  };

  const handleStopRecording = async () => {
    try {
      const transcript = await stopRecording();
      await handleVoiceMessage(transcript);
    } catch (error) {
      console.error('Error processing voice:', error);
      alert('Gagal memproses suara. Coba lagi ya sayang!');
    }
  };
  const handlePlayAudio = (audioUrl: string, messageId: string) => {
    playAudio(audioUrl, messageId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-pink-100">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-800 flex items-center">
                Sayangku
                <Heart className="w-4 h-4 text-pink-500 ml-2 animate-pulse" />
              </h1>
              <p className="text-sm text-gray-500 flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                {isRecording ? 'Mendengarkan...' : isProcessing ? 'Memproses...' : 'Online'}
              </p>
            </div>
            <div className="ml-auto flex items-center space-x-2">
              <Volume2 className="w-5 h-5 text-pink-500" />
              <MessageCircle className="w-5 h-5 text-pink-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message}
              onPlayAudio={handlePlayAudio}
              isPlaying={currentlyPlaying === message.id}
            />
          ))}
          
          {isTyping && <TypingIndicator />}
          
          {isGeneratingAudio && (
            <div className="flex justify-center">
              <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-pink-100 flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-pink-500 animate-pulse" />
                <span className="text-sm text-gray-600">Generating voice...</span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <MessageInput 
          onSendMessage={handleSendMessage} 
          onVoiceMessage={handleVoiceMessage}
          disabled={isTyping}
          isRecording={isRecording}
          isProcessingVoice={isProcessing}
          onStartRecording={handleStartRecording}
          onStopRecording={handleStopRecording}
        />
      </div>

      {/* Floating Hearts Animation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-pink-300 opacity-20 animate-bounce"
            style={{
              left: `${20 + i * 30}%`,
              top: `${70 + i * 5}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: '3s'
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;