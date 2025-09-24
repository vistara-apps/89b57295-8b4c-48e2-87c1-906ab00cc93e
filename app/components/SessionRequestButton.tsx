'use client';

import { useState } from 'react';

interface SessionRequestButtonProps {
  variant: 'instantly' | 'scheduled';
  onRequest: (type: 'instantly' | 'scheduled') => void;
  disabled?: boolean;
}

export function SessionRequestButton({ variant, onRequest, disabled }: SessionRequestButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    try {
      await onRequest(variant);
    } finally {
      setIsLoading(false);
    }
  };

  const buttonText = variant === 'instantly' ? 'Start Now' : 'Schedule';
  const buttonClass = variant === 'instantly' ? 'btn-primary' : 'btn-secondary';

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`${buttonClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {isLoading ? 'Requesting...' : buttonText}
    </button>
  );
}
