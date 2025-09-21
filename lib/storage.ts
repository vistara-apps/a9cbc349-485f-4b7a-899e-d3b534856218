import { User, Pet, Challenge, Solution } from './types';
import { db } from './database';

// Storage utilities for managing application state
export class StorageService {
  // User storage
  static async saveUser(user: User): Promise<void> {
    // In a real app, this would persist to a database
    // For now, the in-memory database handles this
    await db.updateUser(user.userId, user);
  }

  static async loadUser(userId: string): Promise<User | null> {
    return await db.getUser(userId);
  }

  static async loadUserByTelegramId(telegramId: string): Promise<User | null> {
    return await db.getUserByTelegramId(telegramId);
  }

  // Pet storage
  static async savePet(pet: Pet): Promise<void> {
    await db.updatePet(pet.petId, pet);
  }

  static async loadPet(petId: string): Promise<Pet | null> {
    return await db.getPet(petId);
  }

  static async loadPetsByOwner(ownerId: string): Promise<Pet[]> {
    return await db.getPetsByOwner(ownerId);
  }

  static async deletePet(petId: string): Promise<boolean> {
    return await db.deletePet(petId);
  }

  // Challenge storage
  static async saveChallenge(challenge: Challenge): Promise<void> {
    await db.updateChallenge(challenge.challengeId, challenge);
  }

  static async loadChallenge(challengeId: string): Promise<Challenge | null> {
    return await db.getChallenge(challengeId);
  }

  static async loadChallengesByPet(petId: string): Promise<Challenge[]> {
    return await db.getChallengesByPet(petId);
  }

  static async loadActiveChallenges(): Promise<Challenge[]> {
    return await db.getActiveChallenges();
  }

  // Solution storage
  static async saveSolution(solution: Solution): Promise<void> {
    await db.updateSolution(solution.solutionId, solution);
  }

  static async loadSolution(solutionId: string): Promise<Solution | null> {
    return await db.getSolution(solutionId);
  }

  static async loadSolutionsByChallenge(challengeId: string): Promise<Solution[]> {
    return await db.getSolutionsByChallenge(challengeId);
  }

  // Bulk operations
  static async loadAllUsers(): Promise<User[]> {
    return await db.getAllUsers();
  }

  static async loadAllPets(): Promise<Pet[]> {
    return await db.getAllPets();
  }

  static async loadAllChallenges(): Promise<Challenge[]> {
    return await db.getAllChallenges();
  }

  static async loadAllSolutions(): Promise<Solution[]> {
    return await db.getAllSolutions();
  }

  // Utility functions
  static async cleanupExpiredChallenges(): Promise<number> {
    return await db.cleanupExpiredChallenges();
  }

  // Data validation helpers
  static validateUser(user: Partial<User>): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!user.userId) errors.push('User ID is required');
    if (typeof user.tokenBalance !== 'number' || user.tokenBalance < 0) {
      errors.push('Token balance must be a non-negative number');
    }

    return { isValid: errors.length === 0, errors };
  }

  static validatePet(pet: Partial<Pet>): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!pet.ownerId) errors.push('Owner ID is required');
    if (!pet.name?.trim()) errors.push('Pet name is required');
    if (!pet.species?.trim()) errors.push('Pet species is required');
    if (!pet.traits || pet.traits.length === 0) errors.push('Pet must have at least one trait');
    if (!pet.abilities || pet.abilities.length === 0) errors.push('Pet must have at least one ability');

    // Validate stats
    const stats = ['happiness', 'health', 'energy'];
    stats.forEach(stat => {
      const value = (pet as any)[stat];
      if (typeof value !== 'number' || value < 0 || value > 100) {
        errors.push(`${stat} must be a number between 0 and 100`);
      }
    });

    return { isValid: errors.length === 0, errors };
  }

  static validateChallenge(challenge: Partial<Challenge>): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!challenge.petId) errors.push('Pet ID is required');
    if (!challenge.description?.trim()) errors.push('Challenge description is required');
    if (!challenge.type) errors.push('Challenge type is required');
    if (!challenge.dueDate || challenge.dueDate <= new Date()) {
      errors.push('Challenge due date must be in the future');
    }
    if (typeof challenge.rewardPoints !== 'number' || challenge.rewardPoints < 0) {
      errors.push('Reward points must be a non-negative number');
    }

    return { isValid: errors.length === 0, errors };
  }

  static validateSolution(solution: Partial<Solution>): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!solution.challengeId) errors.push('Challenge ID is required');
    if (!solution.userId) errors.push('User ID is required');
    if (!solution.content?.trim()) errors.push('Solution content is required');

    return { isValid: errors.length === 0, errors };
  }
}

