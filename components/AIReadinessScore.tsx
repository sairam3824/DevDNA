'use client';

import { motion } from 'framer-motion';

interface AIReadinessScoreProps {
  score: number;
  rank: string;
  percentile: number;
}

export default function AIReadinessScore({ score, rank, percentile }: AIReadinessScoreProps) {
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getRankColor = (rank: string) => {
    if (rank.includes('Visionary')) return 'from-purple-500 to-pink-500';
    if (rank.includes('Architect')) return 'from-blue-500 to-purple-500';
    if (rank.includes('Builder')) return 'from-green-500 to-blue-500';
    if (rank.includes('Explorer')) return 'from-yellow-500 to-green-500';
    return 'from-gray-500 to-yellow-500';
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-gradient-to-br from-black/40 to-purple-950/20 rounded-2xl border border-purple-500/20 backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-white">AI Readiness Score</h2>
      
      <div className="relative w-48 h-48">
        <svg className="transform -rotate-90 w-48 h-48">
          <circle
            cx="96"
            cy="96"
            r="80"
            stroke="rgba(139, 92, 246, 0.2)"
            strokeWidth="12"
            fill="none"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="80"
            stroke="url(#gradient)"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {score}
          </motion.div>
          <div className="text-sm text-gray-400">/ 100</div>
        </div>
      </div>

      <div className="text-center space-y-2">
        <div className={`text-2xl font-bold bg-gradient-to-r ${getRankColor(rank)} bg-clip-text text-transparent`}>
          {rank}
        </div>
        <div className="text-sm text-gray-400">
          Top {100 - percentile}% globally
        </div>
      </div>

      <div className="w-full space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>AI Novice</span>
          <span>AI Visionary</span>
        </div>
        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-gray-500 via-green-500 via-blue-500 via-purple-500 to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
}
