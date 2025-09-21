'use client';

import Image from 'next/image';
import { Pet, PetStats } from '@/lib/types';
import { getStatColor } from '@/lib/utils';

interface PetCardProps {
  pet: Pet;
  variant?: 'default' | 'interactive';
  onAction?: (action: string) => void;
}

export function PetCard({ pet, variant = 'default', onAction }: PetCardProps) {
  const stats: PetStats = {
    happiness: pet.happiness,
    health: pet.health,
    energy: pet.energy
  };

  return (
    <div className={`pet-card ${variant === 'interactive' ? 'cursor-pointer' : ''}`}>
      {/* Pet Image */}
      <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100">
        <Image
          src={pet.imageUrl}
          alt={pet.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-full px-2 py-1">
          <span className="text-xs font-medium text-gray-700">{pet.species}</span>
        </div>
      </div>

      {/* Pet Info */}
      <div className="space-y-3">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
          <div className="flex flex-wrap gap-1 mt-1">
            {pet.traits.slice(0, 3).map((trait) => (
              <span
                key={trait}
                className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-2">
          {Object.entries(stats).map(([stat, value]) => (
            <div key={stat} className="flex items-center justify-between">
              <span className="text-sm font-medium capitalize text-gray-600">
                {stat}
              </span>
              <div className="flex-1 mx-3 bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${getStatColor(stat as keyof PetStats)}`}
                  style={{ width: `${value}%` }}
                />
              </div>
              <span className="text-sm font-bold text-gray-700">{value}%</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        {variant === 'interactive' && (
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => onAction?.('play')}
              className="button-primary flex-1 text-sm py-2"
            >
              Play
            </button>
            <button
              onClick={() => onAction?.('care')}
              className="button-secondary flex-1 text-sm py-2"
            >
              Care
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
