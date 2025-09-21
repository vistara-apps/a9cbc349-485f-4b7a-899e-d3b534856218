import { User, Pet, Challenge, Solution } from './types';

// In-memory database for development - can be replaced with a real database later
class Database {
  private users: Map<string, User> = new Map();
  private pets: Map<string, Pet> = new Map();
  private challenges: Map<string, Challenge> = new Map();
  private solutions: Map<string, Solution> = new Map();

  // User operations
  async createUser(userData: Omit<User, 'userId' | 'createdAt'>): Promise<User> {
    const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const user: User = {
      ...userData,
      userId,
      createdAt: new Date(),
    };
    this.users.set(userId, user);
    return user;
  }

  async getUser(userId: string): Promise<User | null> {
    return this.users.get(userId) || null;
  }

  async getUserByTelegramId(telegramId: string): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.telegramId === telegramId) {
        return user;
      }
    }
    return null;
  }

  async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    const user = this.users.get(userId);
    if (!user) return null;

    const updatedUser = { ...user, ...updates };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }

  // Pet operations
  async createPet(petData: Omit<Pet, 'petId' | 'createdAt'>): Promise<Pet> {
    const petId = `pet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const pet: Pet = {
      ...petData,
      petId,
      createdAt: new Date(),
    };
    this.pets.set(petId, pet);

    // Update user's pet list
    const user = this.users.get(pet.ownerId);
    if (user) {
      user.petIds.push(petId);
      this.users.set(user.userId, user);
    }

    return pet;
  }

  async getPet(petId: string): Promise<Pet | null> {
    return this.pets.get(petId) || null;
  }

  async getPetsByOwner(ownerId: string): Promise<Pet[]> {
    return Array.from(this.pets.values()).filter(pet => pet.ownerId === ownerId);
  }

  async updatePet(petId: string, updates: Partial<Pet>): Promise<Pet | null> {
    const pet = this.pets.get(petId);
    if (!pet) return null;

    const updatedPet = { ...pet, ...updates };
    this.pets.set(petId, updatedPet);
    return updatedPet;
  }

  async deletePet(petId: string): Promise<boolean> {
    const pet = this.pets.get(petId);
    if (!pet) return false;

    // Remove from user's pet list
    const user = this.users.get(pet.ownerId);
    if (user) {
      user.petIds = user.petIds.filter(id => id !== petId);
      this.users.set(user.userId, user);
    }

    // Delete associated challenges
    const challenges = Array.from(this.challenges.values()).filter(c => c.petId === petId);
    challenges.forEach(c => this.challenges.delete(c.challengeId));

    // Delete associated solutions
    const solutions = Array.from(this.solutions.values()).filter(s =>
      challenges.some(c => c.challengeId === s.challengeId)
    );
    solutions.forEach(s => this.solutions.delete(s.solutionId));

    return this.pets.delete(petId);
  }

  // Challenge operations
  async createChallenge(challengeData: Omit<Challenge, 'challengeId'>): Promise<Challenge> {
    const challengeId = `challenge_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const challenge: Challenge = {
      ...challengeData,
      challengeId,
    };
    this.challenges.set(challengeId, challenge);

    // Update pet's current challenge
    const pet = this.pets.get(challenge.petId);
    if (pet) {
      pet.currentChallengeId = challengeId;
      this.pets.set(pet.petId, pet);
    }

    return challenge;
  }

  async getChallenge(challengeId: string): Promise<Challenge | null> {
    return this.challenges.get(challengeId) || null;
  }

  async getChallengesByPet(petId: string): Promise<Challenge[]> {
    return Array.from(this.challenges.values()).filter(challenge => challenge.petId === petId);
  }

  async getActiveChallenges(): Promise<Challenge[]> {
    return Array.from(this.challenges.values()).filter(challenge =>
      challenge.status === 'active' && challenge.dueDate > new Date()
    );
  }

  async updateChallenge(challengeId: string, updates: Partial<Challenge>): Promise<Challenge | null> {
    const challenge = this.challenges.get(challengeId);
    if (!challenge) return null;

    const updatedChallenge = { ...challenge, ...updates };
    this.challenges.set(challengeId, updatedChallenge);
    return updatedChallenge;
  }

  // Solution operations
  async createSolution(solutionData: Omit<Solution, 'solutionId' | 'timestamp'>): Promise<Solution> {
    const solutionId = `solution_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const solution: Solution = {
      ...solutionData,
      solutionId,
      timestamp: new Date(),
      isAccepted: false,
    };
    this.solutions.set(solutionId, solution);

    // Add to challenge's solutions
    const challenge = this.challenges.get(solution.challengeId);
    if (challenge) {
      challenge.solutions.push(solution);
      this.challenges.set(challenge.challengeId, challenge);
    }

    return solution;
  }

  async getSolution(solutionId: string): Promise<Solution | null> {
    return this.solutions.get(solutionId) || null;
  }

  async getSolutionsByChallenge(challengeId: string): Promise<Solution[]> {
    return Array.from(this.solutions.values()).filter(solution => solution.challengeId === challengeId);
  }

  async updateSolution(solutionId: string, updates: Partial<Solution>): Promise<Solution | null> {
    const solution = this.solutions.get(solutionId);
    if (!solution) return null;

    const updatedSolution = { ...solution, ...updates };
    this.solutions.set(solutionId, updatedSolution);
    return updatedSolution;
  }

  // Utility methods
  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getAllPets(): Promise<Pet[]> {
    return Array.from(this.pets.values());
  }

  async getAllChallenges(): Promise<Challenge[]> {
    return Array.from(this.challenges.values());
  }

  async getAllSolutions(): Promise<Solution[]> {
    return Array.from(this.solutions.values());
  }

  // Cleanup expired challenges
  async cleanupExpiredChallenges(): Promise<number> {
    const now = new Date();
    let expiredCount = 0;

    for (const [challengeId, challenge] of this.challenges) {
      if (challenge.status === 'active' && challenge.dueDate <= now) {
        challenge.status = 'expired';
        this.challenges.set(challengeId, challenge);
        expiredCount++;
      }
    }

    return expiredCount;
  }
}

// Export singleton instance
export const db = new Database();

