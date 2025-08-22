import { useState, useRef, useCallback } from 'react';
import { SpeechRecognitionService } from '../services/speechRecognition';

export const useVoiceRecording = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const speechRecognitionRef = useRef<SpeechRecognitionService | null>(null);
  const recognitionPromiseRef = useRef<Promise<string> | null>(null);

  // Initialize speech recognition service
  if (!speechRecognitionRef.current) {
    speechRecognitionRef.current = new SpeechRecognitionService();
  }

  const startRecording = useCallback(async () => {
    try {
      if (!speechRecognitionRef.current?.isBrowserSupported()) {
        throw new Error('Speech recognition tidak didukung di browser ini');
      }
      
      setIsRecording(true);
      // Start speech recognition and store the promise
      recognitionPromiseRef.current = speechRecognitionRef.current.startListening();
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Tidak bisa mengakses speech recognition. Pastikan browser mendukung fitur ini.');
    }
  }, []);

  const stopRecording = useCallback((): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (speechRecognitionRef.current && isRecording && recognitionPromiseRef.current) {
        setIsRecording(false);
        setIsProcessing(true);
        
        // Stop the speech recognition
        speechRecognitionRef.current.stopListening();
        
        // Wait for the recognition promise to resolve
        recognitionPromiseRef.current
          .then((transcript) => {
            setIsProcessing(false);
            recognitionPromiseRef.current = null;
            resolve(transcript);
          })
          .catch((error) => {
            setIsProcessing(false);
            recognitionPromiseRef.current = null;
            reject(error);
          });
      } else {
        reject(new Error('Recording not active'));
      }
    });
  }, [isRecording]);

  return {
    isRecording,
    isProcessing,
    setIsProcessing,
    startRecording,
    stopRecording
  };
};