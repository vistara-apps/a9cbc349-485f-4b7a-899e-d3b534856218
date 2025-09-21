'use client';

import { Challenge } from '@/lib/types';
import { getDifficultyColor, formatTimeAgo } from '@/lib/utils';

interface ChallengeCardProps {
  challenge: Challenge;
  variant?: 'active' | 'completed';
  onAccept?: () => void;
  onViewSolutions?: () => void;
}

export function ChallengeCard({ 
  challenge, 
  variant = 'active', 
  onAccept, 
  onViewSolutions 
}: ChallengeCardProps) {
  const isCompleted = variant === 'completed' || challenge.status === 'completed';
  
  return (
    <div className={`challenge-card ${isCompleted ? 'opacity-75' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">
            {challenge.type === 'feeding' && '🍖'}
            {challenge.type === 'playing' && '🎾'}
            {challenge.type === 'training' && '🎯'}
            {challenge.type === 'social' && '👥'}
            {challenge.type === 'puzzle' && '🧩'}
          </span>
          <div>
            <h3 className="font-bold text-white capitalize">{challenge.type} Challenge</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${getDifficultyColor(challenge.difficulty)} text-white font-medium`}>
                {challenge.difficulty}
              </span>
              <span className="text-xs text-white/70">
                {challenge.rewardPoints} points
              </span>
            </div>
          </div>
        </div>
        
        {!isCompleted && (
          <div className="text-xs text-white/70">
            Due {formatTimeAgo(challenge.dueDate)}
          </div>
        )}
      </div>

      <p className="text-white/90 text-sm mb-4 leading-relaxed">
        {challenge.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="text-xs text-white/70">
          {challenge.solutions.length} community solutions
        </div>
        
        <div className="flex gap-2">
          {!isCompleted && onAccept && (
            <button
              onClick={onAccept}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
            >
              Accept
            </button>
          )}
          
          {onViewSolutions && (
            <button
              onClick={onViewSolutions}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
            >
              View Solutions
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
