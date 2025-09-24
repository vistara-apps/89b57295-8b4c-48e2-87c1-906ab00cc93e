export interface User {
  farcasterId: string;
  displayName: string;
  profilePicUrl: string;
  expertiseTags: string[];
  isExpert: boolean;
  availabilityStatus: 'available' | 'busy' | 'offline';
  pricePerSession?: number;
}

export interface Session {
  sessionId: string;
  requesterFarcasterId: string;
  expertFarcasterId: string;
  startTime: Date;
  endTime?: Date;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  price: number;
  callUrl?: string;
  skillTopic?: string;
}

export interface SessionRequest {
  requestId: string;
  requesterFarcasterId: string;
  expertFarcasterId: string;
  skillTopic: string;
  price: number;
  timestamp: Date;
}

export type AvailabilityStatus = 'available' | 'busy' | 'offline';
export type SessionStatus = 'pending' | 'active' | 'completed' | 'cancelled';
