'use client';

import { useState, useEffect } from 'react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { User, Session, SessionRequest } from '@/lib/types';
import { ProfileCard } from './components/ProfileCard';
import { VideoCall } from './components/VideoCall';
import { StatusMessage } from './components/StatusMessage';
import { ExpertDashboard } from './components/ExpertDashboard';
import { SessionRequestButton } from './components/SessionRequestButton';
import { generateSessionId, generateRequestId } from '@/lib/utils';
import { Search, Users, Star } from 'lucide-react';

// Mock data for demonstration
const mockExperts: User[] = [
  {
    farcasterId: 'expert1',
    displayName: 'Sarah Chen',
    profilePicUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    expertiseTags: ['JavaScript', 'React', 'Web Development'],
    isExpert: true,
    availabilityStatus: 'available',
    pricePerSession: 3.50
  },
  {
    farcasterId: 'expert2',
    displayName: 'Mike Rodriguez',
    profilePicUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    expertiseTags: ['Guitar', 'Music Theory', 'Songwriting'],
    isExpert: true,
    availabilityStatus: 'available',
    pricePerSession: 2.99
  },
  {
    farcasterId: 'expert3',
    displayName: 'Lisa Park',
    profilePicUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    expertiseTags: ['Design', 'Figma', 'UI/UX'],
    isExpert: true,
    availabilityStatus: 'busy',
    pricePerSession: 4.00
  }
];

export default function HomePage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedExpert, setSelectedExpert] = useState<User | null>(null);
  const [currentSession, setCurrentSession] = useState<Session | null>(null);
  const [sessionStatus, setSessionStatus] = useState<'idle' | 'requesting' | 'connecting' | 'active' | 'completed'>('idle');
  const [pendingRequests, setPendingRequests] = useState<SessionRequest[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'browse' | 'dashboard'>('browse');

  // Mock current user - in real app, this would come from authentication
  useEffect(() => {
    const mockUser: User = {
      farcasterId: 'user123',
      displayName: 'Alex Johnson',
      profilePicUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      expertiseTags: ['Python', 'Data Science'],
      isExpert: true,
      availabilityStatus: 'available',
      pricePerSession: 3.00
    };
    setCurrentUser(mockUser);

    // Mock pending requests for expert dashboard
    if (mockUser.isExpert) {
      const mockRequests: SessionRequest[] = [
        {
          requestId: generateRequestId(),
          requesterFarcasterId: 'learner1',
          expertFarcasterId: mockUser.farcasterId,
          skillTopic: 'Python Basics',
          price: 3.00,
          timestamp: new Date()
        }
      ];
      setPendingRequests(mockRequests);
    }
  }, []);

  const handleRequestSession = async (expert: User) => {
    if (!currentUser) return;

    setSelectedExpert(expert);
    setSessionStatus('requesting');

    // Simulate request processing
    setTimeout(() => {
      setSessionStatus('connecting');
      
      // Simulate connection
      setTimeout(() => {
        const session: Session = {
          sessionId: generateSessionId(),
          requesterFarcasterId: currentUser.farcasterId,
          expertFarcasterId: expert.farcasterId,
          startTime: new Date(),
          status: 'active',
          price: expert.pricePerSession || 3.00,
          skillTopic: expert.expertiseTags[0]
        };
        setCurrentSession(session);
        setSessionStatus('active');
      }, 2000);
    }, 1500);
  };

  const handleEndCall = () => {
    setSessionStatus('completed');
    setTimeout(() => {
      setCurrentSession(null);
      setSelectedExpert(null);
      setSessionStatus('idle');
    }, 3000);
  };

  const handleAcceptRequest = (requestId: string) => {
    setPendingRequests(prev => prev.filter(req => req.requestId !== requestId));
    // In real app, would start session with requester
  };

  const handleDeclineRequest = (requestId: string) => {
    setPendingRequests(prev => prev.filter(req => req.requestId !== requestId));
  };

  const handleUpdateAvailability = (status: 'available' | 'busy' | 'offline') => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, availabilityStatus: status });
    }
  };

  const filteredExperts = mockExperts.filter(expert =>
    expert.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    expert.expertiseTags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="glass-card p-8 text-center max-w-md w-full">
          <h1 className="text-2xl font-bold text-text-primary mb-4">
            Welcome to SkillSwap Micro
          </h1>
          <p className="text-text-secondary mb-6">
            Connect your wallet to start learning and teaching in 5-minute bursts.
          </p>
          <Wallet>
            <ConnectWallet>
              <Avatar className="h-6 w-6" />
              <Name />
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    );
  }

  // Active session view
  if (currentSession && sessionStatus === 'active') {
    return (
      <div className="min-h-screen p-4">
        <div className="max-w-md mx-auto h-full">
          <VideoCall
            sessionId={currentSession.sessionId}
            duration={300} // 5 minutes
            onEndCall={handleEndCall}
            onRateLesson={() => {
              // Handle rating
              handleEndCall();
            }}
          />
        </div>
      </div>
    );
  }

  // Status messages during session setup
  if (sessionStatus !== 'idle' && sessionStatus !== 'active') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <StatusMessage variant={sessionStatus} />
          {sessionStatus === 'completed' && (
            <div className="mt-6 text-center">
              <p className="text-text-secondary mb-4">
                Thanks for using SkillSwap Micro!
              </p>
              <button
                onClick={() => {
                  setSessionStatus('idle');
                  setCurrentSession(null);
                  setSelectedExpert(null);
                }}
                className="btn-primary"
              >
                Browse More Experts
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-text-primary">
              SkillSwap Micro
            </h1>
            <Wallet>
              <ConnectWallet>
                <Avatar className="h-8 w-8" />
              </ConnectWallet>
            </Wallet>
          </div>
          <p className="text-text-secondary">
            Learn and earn in 5-minute video bursts
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex mb-6 bg-surface rounded-lg p-1">
          <button
            onClick={() => setActiveTab('browse')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === 'browse'
                ? 'bg-accent text-bg'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Search className="w-4 h-4 inline mr-2" />
            Browse
          </button>
          {currentUser.isExpert && (
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'dashboard'
                  ? 'bg-accent text-bg'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Dashboard
            </button>
          )}
        </div>

        {/* Content */}
        {activeTab === 'browse' ? (
          <div className="space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Search skills or experts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-surface border border-white border-opacity-10 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent"
              />
            </div>

            {/* Featured Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4 text-center">
                <Users className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-text-primary">
                  {mockExperts.filter(e => e.availabilityStatus === 'available').length}
                </p>
                <p className="text-sm text-text-secondary">Available Now</p>
              </div>
              <div className="glass-card p-4 text-center">
                <Star className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold text-text-primary">4.9</p>
                <p className="text-sm text-text-secondary">Avg Rating</p>
              </div>
            </div>

            {/* Expert List */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-text-primary">
                Available Experts
              </h2>
              {filteredExperts.map((expert) => (
                <ProfileCard
                  key={expert.farcasterId}
                  user={expert}
                  variant="expert"
                  onRequestSession={() => handleRequestSession(expert)}
                />
              ))}
            </div>
          </div>
        ) : (
          <ExpertDashboard
            user={currentUser}
            pendingRequests={pendingRequests}
            onAcceptRequest={handleAcceptRequest}
            onDeclineRequest={handleDeclineRequest}
            onUpdateAvailability={handleUpdateAvailability}
          />
        )}
      </div>
    </div>
  );
}
