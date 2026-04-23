export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="relative w-32 h-32 mx-auto">
          <div className="absolute inset-0 animate-spin">
            <div className="w-full h-full border-4 border-purple-500/30 border-t-purple-500 rounded-full" />
          </div>
          <div className="absolute inset-4 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}>
            <div className="w-full h-full border-4 border-pink-500/30 border-t-pink-500 rounded-full" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Analyzing Developer DNA</h2>
          <p className="text-gray-400">Scanning repos, commits, and contribution patterns...</p>
        </div>
        
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
