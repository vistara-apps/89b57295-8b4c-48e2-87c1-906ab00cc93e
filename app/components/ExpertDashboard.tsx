'use client';

import { useState } from 'react';
import { User, SessionRequest } from '@/lib/types';
import { ProfileCard } from './ProfileCard';
import { formatPrice } from '@/lib/utils';
import { CheckCircle, XCircle } from 'lucide-react';

interface ExpertDashboardProps {
  user: User;
  pendingRequests: SessionRequest[];
  onAcceptRequest: (requestId: string) => void;
  onDeclineRequest: (requestId: string) => void;
  onUpdateAvailability: (status: 'available' | 'busy' | 'offline') => void;
}

export function ExpertDashboard({
  user,
  pendingRequests,
  onAcceptRequest,
  onDeclineRequest,
  onUpdateAvailability
}: ExpertDashboardProps) {
  const [selectedStatus, setSelectedStatus] = useState(user.availabilityStatus);

  const handleStatusChange = (status: 'available' | 'busy' | 'offline') => {
    setSelectedStatus(status);
    onUpdateAvailability(status);
  };

  return (
    <div className="space-y-6">
      {/* Expert Profile */}
      <ProfileCard user={user} variant="expert" />

      {/* Availability Controls */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Availability Status
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {(['available', 'busy', 'offline'] as const).map((status) => (
            <button
              key={status}
              onClick={() => handleStatusChange(status)}
              className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedStatus === status
                  ? 'bg-accent text-bg'
                  : 'bg-surface text-text-secondary hover:bg-opacity-80'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Pending Requests */}
      {pendingRequests.length > 0 && (
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Pending Requests ({pendingRequests.length})
          </h3>
          <div className="space-y-4">
            {pendingRequests.map((request) => (
              <div
                key={request.requestId}
                className="bg-surface p-4 rounded-lg border border-white border-opacity-10"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-medium text-text-primary">
                      Skill: {request.skillTopic}
                    </p>
                    <p className="text-sm text-text-secondary">
                      From: {request.requesterFarcasterId}
                    </p>
                  </div>
                  <p className="text-accent font-semibold">
                    {formatPrice(request.price)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onAcceptRequest(request.requestId)}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Accept
                  </button>
                  <button
                    onClick={() => onDeclineRequest(request.requestId)}
                    className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200"
                  >
                    <XCircle className="w-4 h-4" />
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
