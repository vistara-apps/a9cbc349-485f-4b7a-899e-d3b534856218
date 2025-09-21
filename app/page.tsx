'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { PetCard } from '@/components/PetCard';
import { ChallengeCard } from '@/components/ChallengeCard';
import { CommunityFeed } from '@/components/CommunityFeed';
import { CreatePetModal } from '@/components/CreatePetModal';
import { SolutionInput } from '@/components/SolutionInput';
import { Pet, Challenge, CommunityChallenge } from '@/lib/types';
import { generatePetImageUrl, generateChallenge } from '@/lib/utils';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('daily-care');
  const [pets, setPets] = useState<Pet[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [showCreatePet, setShowCreatePet] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);

  // Mock community challenges
  const communityCharlenges: CommunityChallenge[] = [
    {
      id: '1',
      title: 'Playful Pup Needs Exercise',
      description: 'This energetic golden retriever needs creative exercise ideas!',
      petImageUrl: generatePetImageUrl('Dog', ['Playful', 'Energetic']),
      difficulty: 'easy',
      participants: 12,
      reward: 50
    },
    {
      id: '2',
      title: 'Mysterious Cat Puzzle',
      description: 'A curious cat found a complex puzzle box and needs help solving it.',
      petImageUrl: generatePetImageUrl('Cat', ['Curious', 'Independent']),
      difficulty: 'hard',
      participants: 8,
      reward: 150
    },
    {
      id: '3',
      title: 'Dragon Training Challenge',
      description: 'Young dragon wants to learn new magical abilities.',
      petImageUrl: generatePetImageUrl('Dragon', ['Brave', 'Magical']),
      difficulty: 'medium',
      participants: 15,
      reward: 100
    }
  ];

  // Initialize with a sample pet if none exist
  useEffect(() => {
    if (pets.length === 0) {
      const samplePet: Pet = {
        petId: 'sample_pet_1',
        ownerId: 'user_1',
        name: 'Sunny',
        species: 'Fox',
        traits: ['Playful', 'Curious', 'Energetic'],
        abilities: ['Agility', 'Intelligence'],
        visualStylePrompt: 'A cute fox with playful, curious, energetic personality',
        imageUrl: generatePetImageUrl('Fox', ['Playful', 'Curious', 'Energetic']),
        happiness: 85,
        health: 92,
        energy: 78,
        challengeHistory: [],
        createdAt: new Date(),
        lastFed: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
      };
      setPets([samplePet]);

      // Generate initial challenge
      const initialChallenge: Challenge = {
        challengeId: 'challenge_1',
        petId: samplePet.petId,
        description: generateChallenge(samplePet),
        type: 'playing',
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours from now
        rewardPoints: 75,
        solutions: [],
        status: 'active',
        difficulty: 'medium'
      };
      setChallenges([initialChallenge]);
    }
  }, [pets.length]);

  const handleCreatePet = (petData: any) => {
    setPets(prev => [...prev, petData]);
    // Optionally generate first challenge
    generateFirstChallenge(petData.petId);
  };

  const generateFirstChallenge = async (petId: string) => {
    try {
      const response = await fetch('/api/challenges', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ petId }),
      });

      if (response.ok) {
        const { challenge } = await response.json();
        setChallenges(prev => [...prev, challenge]);
      }
    } catch (error) {
      console.error('Error generating first challenge:', error);
    }
  };

  const handlePetAction = (action: string) => {
    console.log(`Pet action: ${action}`);
    // Handle pet actions like play, care, etc.
  };

  const handleAcceptChallenge = async (challengeId: string) => {
    try {
      // For now, just mark as accepted locally
      setChallenges(prev => prev.map(c =>
        c.challengeId === challengeId
          ? { ...c, status: 'accepted' as const }
          : c
      ));
    } catch (error) {
      console.error('Error accepting challenge:', error);
    }
  };

  const handleSubmitSolution = async (solution: string) => {
    if (!selectedChallenge) return;

    try {
      const response = await fetch('/api/solutions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          challengeId: selectedChallenge.challengeId,
          userId: 'user_1', // This would come from auth
          content: solution,
        }),
      });

      if (response.ok) {
        const { solution: newSolution } = await response.json();
        // Update local state
        setChallenges(prev => prev.map(c =>
          c.challengeId === selectedChallenge.challengeId
            ? { ...c, solutions: [...c.solutions, newSolution] }
            : c
        ));
        setSelectedChallenge(null);
      }
    } catch (error) {
      console.error('Error submitting solution:', error);
    }
  };

  const handleJoinChallenge = (challengeId: string) => {
    console.log(`Joined community challenge: ${challengeId}`);
    // Handle joining community challenge
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case 'daily-care':
      case 'daily-care-alt':
        return (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white text-shadow mb-2">
                  AI Virtual Pet Care
                </h1>
                <p className="text-white/80">
                  Craft unique AI companions and foster them through community-driven challenges
                </p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">🐾</span>
              </div>
            </div>

            {/* Main Pet Display */}
            {pets.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="lg:col-span-1">
                  <PetCard 
                    pet={pets[0]} 
                    variant="interactive" 
                    onAction={handlePetAction}
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-yellow-400/80 to-orange-400/80 backdrop-blur-sm rounded-lg p-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">⭐</span>
                      <span className="font-bold">Special Offer</span>
                    </div>
                    <p className="text-sm">5 Star Decor Pet Good Texture</p>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="button-primary flex-1">
                      Play
                    </button>
                    <button className="button-secondary flex-1">
                      Care
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🐾</div>
                <h2 className="text-2xl font-bold text-white mb-2">No pets yet!</h2>
                <p className="text-white/80 mb-6">Create your first AI companion to get started</p>
                <button
                  onClick={() => setShowCreatePet(true)}
                  className="button-primary"
                >
                  Create Your First Pet
                </button>
              </div>
            )}

            {/* Community Challenges */}
            <CommunityFeed 
              challenges={communityCharlenges}
              onJoinChallenge={handleJoinChallenge}
            />
          </div>
        );

      case 'challenges':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white text-shadow">Active Challenges</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenges.map((challenge) => (
                <ChallengeCard
                  key={challenge.challengeId}
                  challenge={challenge}
                  onAccept={() => handleAcceptChallenge(challenge.challengeId)}
                  onViewSolutions={() => setSelectedChallenge(challenge)}
                />
              ))}
            </div>

            {selectedChallenge && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white">Submit Your Solution</h2>
                <SolutionInput
                  challengeId={selectedChallenge.challengeId}
                  onSubmit={handleSubmitSolution}
                  placeholder="Share your creative solution for this challenge..."
                />
              </div>
            )}
          </div>
        );

      case 'feed':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white text-shadow">Feed Your Pets</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pets.map((pet) => (
                <div key={pet.petId} className="pet-card">
                  <PetCard pet={pet} />
                  <button className="w-full mt-4 bg-gradient-to-r from-green-400 to-emerald-400 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                    🍖 Feed {pet.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <h1 className="text-3xl font-bold text-white text-shadow mb-4">
              {activeSection.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </h1>
            <p className="text-white/80">This section is coming soon!</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300">
      <div className="flex">
        <Sidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        
        <main className="flex-1 p-6 max-w-6xl">
          {renderMainContent()}
          
          {/* Floating Create Pet Button */}
          {pets.length > 0 && (
            <button
              onClick={() => setShowCreatePet(true)}
              className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 flex items-center justify-center text-2xl"
              title="Create New Pet"
            >
              +
            </button>
          )}
        </main>
      </div>

      <CreatePetModal
        isOpen={showCreatePet}
        onClose={() => setShowCreatePet(false)}
        onCreatePet={handleCreatePet}
      />
    </div>
  );
}
