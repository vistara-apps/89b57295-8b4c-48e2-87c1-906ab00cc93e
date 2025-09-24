'use client';

import { AvailabilityStatus } from '@/lib/types';

interface AvailabilityIndicatorProps {
  status: AvailabilityStatus;
  variant?: 'online' | 'offline';
}

export function AvailabilityIndicator({ status }: AvailabilityIndicatorProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'available':
        return 'bg-green-500';
      case 'busy':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className={`w-3 h-3 rounded-full ${getStatusColor()}`} />
  );
}
