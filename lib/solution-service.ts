import { Solution, Challenge, User } from './types';
import { StorageService } from './storage';

export class SolutionService {
  // Submit a solution for a challenge
  static async submitSolution(
    challengeId: string,
    userId: string,
    content: string
  ): Promise<Solution | null> {
    // Validate challenge exists and is active
    const challenge = await StorageService.loadChallenge(challengeId);
    if (!challenge || challenge.status !== 'active') {
      return null;
    }

    // Validate user exists
    const user = await StorageService.loadUser(userId);
    if (!user) {
      return null;
    }

    // Create solution
    const solutionData = {
      challengeId,
      userId,
      content: content.trim(),
      upvotes: 0,
      isAccepted: false,
    };

    const solution = await StorageService.saveSolution(solutionData as Solution);

    // Add to challenge's solutions
    challenge.solutions.push(solution);
    await StorageService.saveChallenge(challenge);

    return solution;
  }

  // Upvote a solution
  static async upvoteSolution(solutionId: string, userId: string): Promise<boolean> {
    const solution = await StorageService.loadSolution(solutionId);
    if (!solution) return false;

    // Prevent self-upvoting
    if (solution.userId === userId) return false;

    // Increment upvotes
    solution.upvotes += 1;
    await StorageService.saveSolution(solution);

    return true;
  }

  // Accept a solution (pet owner marks it as accepted)
  static async acceptSolution(solutionId: string, ownerId: string): Promise<boolean> {
    const solution = await StorageService.loadSolution(solutionId);
    if (!solution) return false;

    // Verify the owner owns the pet that has this challenge
    const challenge = await StorageService.loadChallenge(solution.challengeId);
    if (!challenge) return false;

    const pet = await StorageService.loadPet(challenge.petId);
    if (!pet || pet.ownerId !== ownerId) return false;

    // Mark solution as accepted
    solution.isAccepted = true;
    await StorageService.saveSolution(solution);

    // Award points to solution submitter
    const submitter = await StorageService.loadUser(solution.userId);
    if (submitter) {
      submitter.tokenBalance += challenge.rewardPoints;
      await StorageService.saveUser(submitter);
    }

    // Mark challenge as completed
    challenge.status = 'completed';
    await StorageService.saveChallenge(challenge);

    // Update pet's challenge history
    pet.challengeHistory.push(challenge.challengeId);
    pet.currentChallengeId = undefined;
    await StorageService.savePet(pet);

    return true;
  }

  // Get solutions for a challenge
  static async getSolutionsForChallenge(challengeId: string): Promise<Solution[]> {
    return await StorageService.loadSolutionsByChallenge(challengeId);
  }

  // Get user's submitted solutions
  static async getSolutionsByUser(userId: string): Promise<Solution[]> {
    const allSolutions = await StorageService.loadAllSolutions();
    return allSolutions.filter(s => s.userId === userId);
  }

  // Get top solutions for a challenge (by upvotes)
  static async getTopSolutions(challengeId: string, limit: number = 10): Promise<Solution[]> {
    const solutions = await StorageService.loadSolutionsByChallenge(challengeId);
    return solutions
      .sort((a, b) => b.upvotes - a.upvotes)
      .slice(0, limit);
  }

  // Generate AI-powered solution suggestion
  static async generateSolutionSuggestion(challengeDescription: string): Promise<string> {
    try {
      const response = await fetch('/api/ai/suggest-solution', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ challenge: challengeDescription }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate suggestion');
      }

      const data = await response.json();
      return data.suggestion;
    } catch (error) {
      console.error('Error generating solution suggestion:', error);
      return 'Try spending quality time with your pet and observing their needs!';
    }
  }
}

