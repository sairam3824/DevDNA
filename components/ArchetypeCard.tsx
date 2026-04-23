'use client';

import { motion } from 'framer-motion';
import { Archetype } from '@/lib/archetypes';

interface ArchetypeCardProps {
  archetype: Archetype;
}

export default function ArchetypeCard({ archetype }: ArchetypeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="p-8 bg-gradient-to-br from-black/40 to-purple-950/20 rounded-2xl border border-purple-500/20 backdrop-blur-sm"
    >
      <div className="space-y-4">
        <div>
          <h2 className="text-3xl font-bold text-white">{archetype.name}</h2>
          <p className="text-purple-400 text-lg">{archetype.tagline}</p>
        </div>
        
        <p className="text-gray-300 leading-relaxed">{archetype.description}</p>
        
        <div className="space-y-2">
          <div className="text-sm text-gray-400">Famous examples:</div>
          <div className="flex flex-wrap gap-2">
            {archetype.famousExamples.map((name) => (
              <span
                key={name}
                className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
        
        <div className="pt-4 border-t border-purple-500/20">
          <div className="text-sm text-gray-400 mb-2">Next evolution:</div>
          <p className="text-gray-300">{archetype.nextEvolution}</p>
        </div>
      </div>
    </motion.div>
  );
}
