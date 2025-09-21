'use client';

import Image from 'next/image';
import { CommunityChallenge } from '@/lib/types';
import { getDifficultyColor } from '@/lib/utils';

interface CommunityFeedProps {
  challenges: CommunityChallenge[];
  variant?: 'feedItem';
  onJoinChallenge?: (challengeId: string) => void;
}

export function CommunityFeed({ challenges, onJoinChallenge }: CommunityFeedProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white text-shadow">
          Community Driven Challenges
        </h2>
        <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200">
          Feeling Fact
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className="bg-gradient-to-br from-blue-400/80 to-purple-400/80 backdrop-blur-sm rounded-lg p-4 text-white hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            {/* Challenge Image */}
            <div className="relative w-full h-32 mb-3 rounded-lg overflow-hidden">
              <Image
                src={challenge.petImageUrl}
                alt={challenge.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute top-2 right-2">
                <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${getDifficultyColor(challenge.difficulty)} text-white font-medium`}>
                  {challenge.difficulty}
                </span>
              </div>
            </div>

            {/* Challenge Info */}
            <div className="space-y-2">
              <h3 className="font-bold text-white">{challenge.title}</h3>
              <p className="text-white/80 text-sm line-clamp-2">
                {challenge.description}
              </p>
              
              <div className="flex items-center justify-between text-xs text-white/70">
                <span>{challenge.participants} participants</span>
                <span>🏆 {challenge.reward} points</span>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => onJoinChallenge?.(challenge.id)}
              className="w-full mt-3 bg-white/20 hover:bg-white/30 text-white py-2 rounded-lg font-medium transition-all duration-200"
            >
              Join Challenge
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
