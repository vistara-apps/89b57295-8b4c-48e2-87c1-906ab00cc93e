'use client';

import { Loader2, CheckCircle, XCircle, Clock, Video } from 'lucide-react';

interface StatusMessageProps {
  variant: 'requesting' | 'connecting' | 'inProgress' | 'completed' | 'failed';
  message?: string;
}

export function StatusMessage({ variant, message }: StatusMessageProps) {
  const getIcon = () => {
    switch (variant) {
      case 'requesting':
        return <Clock className="w-6 h-6 text-accent animate-pulse" />;
      case 'connecting':
        return <Loader2 className="w-6 h-6 text-accent animate-spin" />;
      case 'inProgress':
        return <Video className="w-6 h-6 text-green-500" />;
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'failed':
        return <XCircle className="w-6 h-6 text-red-500" />;
      default:
        return null;
    }
  };

  const getDefaultMessage = () => {
    switch (variant) {
      case 'requesting':
        return 'Sending request to expert...';
      case 'connecting':
        return 'Connecting to video call...';
      case 'inProgress':
        return 'Session in progress';
      case 'completed':
        return 'Session completed successfully!';
      case 'failed':
        return 'Session failed to connect';
      default:
        return '';
    }
  };

  return (
    <div className="flex items-center justify-center gap-3 p-4 glass-card">
      {getIcon()}
      <span className="text-text-primary font-medium">
        {message || getDefaultMessage()}
      </span>
    </div>
  );
}
