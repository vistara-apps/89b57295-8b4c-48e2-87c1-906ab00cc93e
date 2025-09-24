'use client';

import { User } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { AvailabilityIndicator } from './AvailabilityIndicator';

interface ProfileCardProps {
  user: User;
  variant: 'expert' | 'learner';
  onRequestSession?: () => void;
}

export function ProfileCard({ user, variant, onRequestSession }: ProfileCardProps) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-start gap-4 mb-4">
        <img
          src={user.profilePicUrl}
          alt={user.displayName}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="text-xl font-bold text-text-primary mb-1">
            {user.displayName}
          </h3>
          <div className="flex items-center gap-2 mb-2">
            <AvailabilityIndicator status={user.availabilityStatus} />
            <span className="text-sm text-text-secondary capitalize">
              {user.availabilityStatus}
            </span>
          </div>
          {variant === 'expert' && user.pricePerSession && (
            <p className="text-accent font-semibold">
              {formatPrice(user.pricePerSession)} / 5 min
            </p>
          )}
        </div>
      </div>

      {user.expertiseTags.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-2">Skills:</p>
          <div className="flex flex-wrap gap-2">
            {user.expertiseTags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary bg-opacity-20 text-primary text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {variant === 'expert' && user.availabilityStatus === 'available' && onRequestSession && (
        <button
          onClick={onRequestSession}
          className="btn-primary w-full"
        >
          Request 5-Min Lesson
        </button>
      )}
    </div>
  );
}
