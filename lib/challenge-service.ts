import { Challenge, Pet } from './types';
import { generateChallenge } from './utils';
import { StorageService } from './storage';

export class ChallengeService {
  // Generate a new challenge for a pet
  static async generateChallengeForPet(pet: Pet): Promise<Challenge> {
    const challengeData = {
      petId: pet.petId,
      description: generateChallenge(pet),
      type: this.getRandomChallengeType(),
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      rewardPoints: this.getRandomReward(pet),
      solutions: [],
      status: 'active' as const,
      difficulty: this.calculateDifficulty(pet),
    };

    // Save to database
    const challenge = await StorageService.saveChallenge(challengeData as Challenge);

    // Update pet's current challenge
    await StorageService.savePet({
      ...pet,
      currentChallengeId: challenge.challengeId
    });

    return challenge;
  }

  // Accept a challenge
  static async acceptChallenge(challengeId: string): Promise<Challenge | null> {
    const challenge = await StorageService.loadChallenge(challengeId);
    if (!challenge || challenge.status !== 'active') {
      return null;
    }

    // Mark as accepted (could add more logic here)
    return challenge;
  }

  // Complete a challenge with a solution
  static async completeChallenge(challengeId: string, solutionId: string): Promise<boolean> {
    const challenge = await StorageService.loadChallenge(challengeId);
    if (!challenge || challenge.status !== 'active') {
      return false;
    }

    // Mark challenge as completed
    await StorageService.saveChallenge({
      ...challenge,
      status: 'completed'
    });

    // Update pet's challenge history
    const pet = await StorageService.loadPet(challenge.petId);
    if (pet) {
      await StorageService.savePet({
        ...pet,
        challengeHistory: [...pet.challengeHistory, challengeId],
        currentChallengeId: undefined
      });
    }

    return true;
  }

  // Get active challenges for a user
  static async getActiveChallengesForUser(userId: string): Promise<Challenge[]> {
    const user = await StorageService.loadUser(userId);
    if (!user) return [];

    const challenges: Challenge[] = [];
    for (const petId of user.petIds) {
      const pet = await StorageService.loadPet(petId);
      if (pet?.currentChallengeId) {
        const challenge = await StorageService.loadChallenge(pet.currentChallengeId);
        if (challenge && challenge.status === 'active') {
          challenges.push(challenge);
        }
      }
    }

    return challenges;
  }

  // Check and expire overdue challenges
  static async expireOverdueChallenges(): Promise<number> {
    const activeChallenges = await StorageService.loadActiveChallenges();
    let expiredCount = 0;

    for (const challenge of activeChallenges) {
      if (challenge.dueDate <= new Date()) {
        await StorageService.saveChallenge({
          ...challenge,
          status: 'expired'
        });

        // Clear current challenge from pet
        const pet = await StorageService.loadPet(challenge.petId);
        if (pet && pet.currentChallengeId === challenge.challengeId) {
          await StorageService.savePet({
            ...pet,
            currentChallengeId: undefined
          });
        }

        expiredCount++;
      }
    }

    return expiredCount;
  }

  // Helper methods
  private static getRandomChallengeType(): Challenge['type'] {
    const types: Challenge['type'][] = ['feeding', 'playing', 'training', 'social', 'puzzle'];
    return types[Math.floor(Math.random() * types.length)];
  }

  private static getRandomReward(pet: Pet): number {
    // Base reward on pet's level/stats
    const baseReward = 25;
    const statBonus = Math.floor((pet.happiness + pet.health + pet.energy) / 30);
    return baseReward + statBonus + Math.floor(Math.random() * 25);
  }

  private static calculateDifficulty(pet: Pet): 'easy' | 'medium' | 'hard' {
    const avgStats = (pet.happiness + pet.health + pet.energy) / 3;

    if (avgStats >= 80) return 'hard';
    if (avgStats >= 60) return 'medium';
    return 'easy';
  }
}

