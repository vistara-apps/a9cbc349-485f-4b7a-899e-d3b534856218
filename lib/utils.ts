import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwindcss-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generatePetImageUrl(species: string, traits: string[]): string {
  // Using DiceBear API for consistent pet avatars
  const seed = `${species}-${traits.join('-')}`;
  return `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(seed)}&backgroundColor=transparent`;
}

export function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  return `${Math.floor(diffInSeconds / 86400)}d ago`;
}

export function getStatColor(stat: 'happiness' | 'health' | 'energy'): string {
  const colors = {
    happiness: 'from-pink-400 to-rose-400',
    health: 'from-green-400 to-emerald-400',
    energy: 'from-blue-400 to-cyan-400'
  };
  return colors[stat];
}

export function getDifficultyColor(difficulty: 'easy' | 'medium' | 'hard'): string {
  const colors = {
    easy: 'from-green-400 to-emerald-400',
    medium: 'from-yellow-400 to-orange-400',
    hard: 'from-red-400 to-pink-400'
  };
  return colors[difficulty];
}

export function generateChallenge(pet: any): string {
  const challenges = {
    feeding: [
      `${pet.name} is looking hungry and needs their favorite treat!`,
      `Time for ${pet.name}'s special meal - they're getting picky!`,
      `${pet.name} discovered a new food and wants to try it!`
    ],
    playing: [
      `${pet.name} is feeling playful and wants to learn a new game!`,
      `Your ${pet.species.toLowerCase()} needs some exercise and fun time!`,
      `${pet.name} found a mysterious toy and needs help figuring it out!`
    ],
    training: [
      `${pet.name} is ready to learn a new skill! What should they master?`,
      `Time for ${pet.name}'s training session - they're eager to improve!`,
      `${pet.name} wants to show off their ${pet.abilities[0]} ability!`
    ],
    social: [
      `${pet.name} is feeling lonely and wants to make new friends!`,
      `Your pet wants to organize a playdate with other pets!`,
      `${pet.name} heard about a pet gathering and wants to join!`
    ],
    puzzle: [
      `${pet.name} found a complex puzzle that's stumping them!`,
      `Your clever ${pet.species.toLowerCase()} needs help solving a riddle!`,
      `${pet.name} discovered a mysterious box that won't open!`
    ]
  };
  
  const types = Object.keys(challenges) as Array<keyof typeof challenges>;
  const randomType = types[Math.floor(Math.random() * types.length)];
  const typechallenges = challenges[randomType];
  
  return typechallenges[Math.floor(Math.random() * typechallenges.length)];
}
