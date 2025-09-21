export interface User {
  userId: string;
  telegramId?: string;
  petIds: string[];
  tokenBalance: number;
  createdAt: Date;
}

export interface Pet {
  petId: string;
  ownerId: string;
  name: string;
  species: string;
  traits: string[];
  abilities: string[];
  visualStylePrompt: string;
  imageUrl: string;
  currentChallengeId?: string;
  challengeHistory: string[];
  happiness: number;
  health: number;
  energy: number;
  createdAt: Date;
  lastFed: Date;
}

export interface Challenge {
  challengeId: string;
  petId: string;
  description: string;
  type: 'feeding' | 'playing' | 'training' | 'social' | 'puzzle';
  dueDate: Date;
  rewardPoints: number;
  solutions: Solution[];
  status: 'active' | 'completed' | 'expired';
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Solution {
  solutionId: string;
  challengeId: string;
  userId: string;
  content: string;
  upvotes: number;
  timestamp: Date;
  isAccepted: boolean;
}

export interface PetStats {
  happiness: number;
  health: number;
  energy: number;
}

export interface CommunityChallenge {
  id: string;
  title: string;
  description: string;
  petImageUrl: string;
  difficulty: 'easy' | 'medium' | 'hard';
  participants: number;
  reward: number;
}
