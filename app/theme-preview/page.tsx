'use client';

import { useTheme } from '../components/ThemeProvider';
import { ProfileCard } from '../components/ProfileCard';
import { StatusMessage } from '../components/StatusMessage';
import { AvailabilityIndicator } from '../components/AvailabilityIndicator';

const mockUser = {
  farcasterId: 'preview-user',
  displayName: 'Preview Expert',
  profilePicUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  expertiseTags: ['React', 'TypeScript', 'Design'],
  isExpert: true,
  availabilityStatus: 'available' as const,
  pricePerSession: 3.50
};

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-primary mb-4">
            Theme Preview
          </h1>
          <p className="text-text-secondary mb-6">
            Preview SkillSwap Micro across different blockchain themes
          </p>
        </div>

        {/* Theme Selector */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Select Theme
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {(['default', 'celo', 'solana', 'base', 'coinbase'] as const).map((themeName) => (
              <button
                key={themeName}
                onClick={() => setTheme(themeName)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                  theme === themeName
                    ? 'bg-accent text-bg'
                    : 'bg-surface text-text-secondary hover:bg-opacity-80'
                }`}
              >
                {themeName}
              </button>
            ))}
          </div>
        </div>

        {/* Component Previews */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-text-primary">
            Component Preview
          </h2>

          {/* Profile Card */}
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-3">
              Expert Profile Card
            </h3>
            <ProfileCard user={mockUser} variant="expert" />
          </div>

          {/* Status Messages */}
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-3">
              Status Messages
            </h3>
            <div className="space-y-3">
              <StatusMessage variant="requesting" />
              <StatusMessage variant="connecting" />
              <StatusMessage variant="completed" />
            </div>
          </div>

          {/* Buttons */}
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-3">
              Buttons & Controls
            </h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <button className="btn-primary">Primary Button</button>
                <button className="btn-secondary">Secondary Button</button>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-text-secondary">Availability:</span>
                <div className="flex items-center gap-2">
                  <AvailabilityIndicator status="available" />
                  <span className="text-sm">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <AvailabilityIndicator status="busy" />
                  <span className="text-sm">Busy</span>
                </div>
                <div className="flex items-center gap-2">
                  <AvailabilityIndicator status="offline" />
                  <span className="text-sm">Offline</span>
                </div>
              </div>
            </div>
          </div>

          {/* Color Palette */}
          <div>
            <h3 className="text-lg font-medium text-text-primary mb-3">
              Color Palette
            </h3>
            <div className="glass-card p-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="w-full h-12 bg-bg rounded border"></div>
                  <p className="text-sm text-text-secondary">Background</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-12 bg-surface rounded border"></div>
                  <p className="text-sm text-text-secondary">Surface</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-12 bg-accent rounded"></div>
                  <p className="text-sm text-text-secondary">Accent</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-12 bg-primary rounded"></div>
                  <p className="text-sm text-text-secondary">Primary</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-12 bg-text-primary rounded"></div>
                  <p className="text-sm text-text-secondary">Text Primary</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-12 bg-text-secondary rounded"></div>
                  <p className="text-sm text-text-secondary">Text Secondary</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
