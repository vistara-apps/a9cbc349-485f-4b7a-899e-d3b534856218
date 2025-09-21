'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 flex items-center justify-center p-4">
      <div className="text-center bg-white/80 backdrop-blur-sm rounded-lg p-8 max-w-md w-full">
        <div className="text-6xl mb-4">😿</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Oops! Something went wrong
        </h2>
        <p className="text-gray-600 mb-6">
          Don't worry, your pets are safe! We're working to fix this issue.
        </p>
        <div className="space-y-3">
          <button
            onClick={reset}
            className="w-full bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-200"
          >
            Try Again
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-medium hover:bg-gray-300 transition-colors duration-200"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
