'use client';

import { useState, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, Phone } from 'lucide-react';
import { formatTime } from '@/lib/utils';

interface VideoCallProps {
  sessionId: string;
  duration: number; // in seconds
  onEndCall: () => void;
  onRateLesson?: () => void;
}

export function VideoCall({ sessionId, duration, onEndCall, onRateLesson }: VideoCallProps) {
  const [timeRemaining, setTimeRemaining] = useState(duration);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onEndCall();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onEndCall]);

  return (
    <div className="flex flex-col h-full">
      {/* Timer */}
      <div className="timer-display">
        {formatTime(timeRemaining)}
      </div>

      {/* Video Container */}
      <div className="video-container mb-6">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          <div className="text-center">
            <Video className="w-16 h-16 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-400">Video call in progress</p>
          </div>
        </div>
        
        {/* Session Info Overlay */}
        <div className="absolute top-4 left-4 bg-black bg-opacity-50 px-3 py-1 rounded-full">
          <span className="text-white text-sm">5 minute lesson</span>
        </div>
      </div>

      {/* Controls */}
      <div className="session-controls">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`control-btn mute ${isMuted ? 'bg-red-600' : ''}`}
        >
          {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <button
          onClick={() => setIsVideoOff(!isVideoOff)}
          className={`control-btn camera ${isVideoOff ? 'bg-red-600' : ''}`}
        >
          {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
        </button>

        <button
          onClick={onEndCall}
          className="control-btn end"
        >
          <Phone className="w-5 h-5" />
        </button>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button
          onClick={onEndCall}
          className="btn-secondary"
        >
          End Call
        </button>
        {onRateLesson && (
          <button
            onClick={onRateLesson}
            className="btn-primary"
          >
            Rate Lesson
          </button>
        )}
      </div>
    </div>
  );
}
