export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 animate-bounce">
          <span className="text-3xl">🐾</span>
        </div>
        <h2 className="text-2xl font-bold text-white text-shadow mb-2">
          Loading PetPal AI...
        </h2>
        <p className="text-white/80">
          Preparing your virtual companions
        </p>
      </div>
    </div>
  );
}
