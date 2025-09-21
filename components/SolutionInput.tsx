'use client';

import { useState } from 'react';

interface SolutionInputProps {
  challengeId: string;
  variant?: 'text' | 'media';
  onSubmit: (solution: string) => void;
  placeholder?: string;
}

export function SolutionInput({ 
  challengeId, 
  variant = 'text', 
  onSubmit, 
  placeholder = "Share your solution..." 
}: SolutionInputProps) {
  const [solution, setSolution] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!solution.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSubmit(solution.trim());
      setSolution('');
    } catch (error) {
      console.error('Error submitting solution:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-card">
      <div className="space-y-3">
        <textarea
          value={solution}
          onChange={(e) => setSolution(e.target.value)}
          placeholder={placeholder}
          className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
          rows={3}
          maxLength={500}
        />
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {solution.length}/500 characters
          </span>
          
          <div className="flex gap-2">
            {variant === 'media' && (
              <button
                type="button"
                className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                title="Add media (coming soon)"
              >
                📷
              </button>
            )}
            
            <button
              type="submit"
              disabled={!solution.trim() || isSubmitting}
              className="bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-2 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Solution'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
