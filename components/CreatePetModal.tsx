'use client';

import { useState } from 'react';
import { PET_SPECIES, PET_TRAITS, PET_ABILITIES } from '@/lib/constants';
import { generatePetImageUrl } from '@/lib/utils';

interface CreatePetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePet: (petData: any) => void;
  ownerId?: string;
}

export function CreatePetModal({ isOpen, onClose, onCreatePet, ownerId = 'user_1' }: CreatePetModalProps) {
  const [petData, setPetData] = useState({
    name: '',
    species: '',
    traits: [] as string[],
    abilities: [] as string[]
  });

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTraitToggle = (trait: string) => {
    setPetData(prev => ({
      ...prev,
      traits: prev.traits.includes(trait)
        ? prev.traits.filter(t => t !== trait)
        : prev.traits.length < 3
        ? [...prev.traits, trait]
        : prev.traits
    }));
  };

  const handleAbilityToggle = (ability: string) => {
    setPetData(prev => ({
      ...prev,
      abilities: prev.abilities.includes(ability)
        ? prev.abilities.filter(a => a !== ability)
        : prev.abilities.length < 2
        ? [...prev.abilities, ability]
        : prev.abilities
    }));
  };

  const handleCreatePet = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/pets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ownerId,
          name: petData.name,
          species: petData.species,
          traits: petData.traits,
          abilities: petData.abilities,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create pet');
      }

      const { pet } = await response.json();

      onCreatePet(pet);
      onClose();
      setPetData({ name: '', species: '', traits: [], abilities: [] });
      setStep(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Create Your Pet</h2>
            <button
              onClick={onClose}
              disabled={isLoading}
              className="text-gray-400 hover:text-gray-600 text-2xl disabled:opacity-50"
            >
              ×
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pet Name
                </label>
                <input
                  type="text"
                  value={petData.name}
                  onChange={(e) => setPetData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder="Enter your pet's name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Species
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PET_SPECIES.map((species) => (
                    <button
                      key={species}
                      onClick={() => setPetData(prev => ({ ...prev, species }))}
                      className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                        petData.species === species
                          ? 'border-purple-400 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {species}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!petData.name || !petData.species}
                className="w-full button-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next: Choose Traits
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Personality Traits (Choose up to 3)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PET_TRAITS.map((trait) => (
                    <button
                      key={trait}
                      onClick={() => handleTraitToggle(trait)}
                      className={`p-2 rounded-lg border-2 transition-all duration-200 text-sm ${
                        petData.traits.includes(trait)
                          ? 'border-purple-400 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {trait}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Selected: {petData.traits.length}/3
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-200 text-gray-700 px-4 py-3 rounded-full font-medium hover:bg-gray-300 transition-colors duration-200"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={petData.traits.length === 0}
                  className="flex-1 button-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next: Abilities
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Abilities (Choose up to 2)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PET_ABILITIES.map((ability) => (
                    <button
                      key={ability}
                      onClick={() => handleAbilityToggle(ability)}
                      className={`p-2 rounded-lg border-2 transition-all duration-200 text-sm ${
                        petData.abilities.includes(ability)
                          ? 'border-purple-400 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {ability}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Selected: {petData.abilities.length}/2
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-gray-200 text-gray-700 px-4 py-3 rounded-full font-medium hover:bg-gray-300 transition-colors duration-200"
                >
                  Back
                </button>
                <button
                  onClick={handleCreatePet}
                  disabled={isLoading}
                  className="flex-1 button-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Creating...' : 'Create Pet'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
