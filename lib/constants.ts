export const PET_SPECIES = [
  'Cat', 'Dog', 'Dragon', 'Phoenix', 'Unicorn', 'Fox', 'Wolf', 'Bear'
] as const;

export const PET_TRAITS = [
  'Playful', 'Curious', 'Independent', 'Loyal', 'Energetic', 
  'Calm', 'Brave', 'Gentle', 'Mischievous', 'Wise'
] as const;

export const PET_ABILITIES = [
  'Agility', 'Intelligence', 'Charisma', 'Strength', 
  'Magic', 'Healing', 'Speed', 'Stealth'
] as const;

export const CHALLENGE_TYPES = [
  'feeding', 'playing', 'training', 'social', 'puzzle'
] as const;

export const DIFFICULTY_COLORS = {
  easy: 'from-green-400 to-emerald-400',
  medium: 'from-yellow-400 to-orange-400',
  hard: 'from-red-400 to-pink-400'
} as const;

export const STAT_COLORS = {
  happiness: 'from-pink-400 to-rose-400',
  health: 'from-green-400 to-emerald-400',
  energy: 'from-blue-400 to-cyan-400'
} as const;
