import { Suspense } from 'react';
import DNAHelix from '@/components/DNAHelix';
import AIReadinessScore from '@/components/AIReadinessScore';
import ArchetypeCard from '@/components/ArchetypeCard';
import Link from 'next/link';

async function getProfile(username: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/analyze?username=${username}`, {
    cache: 'no-store',
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch profile');
  }
  
  return res.json();
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  
  let profile;
  try {
    profile = await getProfile(username);
  } catch (error) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-white">Profile Not Found</h1>
          <p className="text-gray-400">Could not find GitHub user: {username}</p>
          <Link
            href="/"
            className="inline-block mt-4 px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            Try Another Username
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="text-purple-400 hover:text-purple-300 transition-colors"
          >
            Back to Home
          </Link>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors text-sm">
              Share on LinkedIn
            </button>
            <button className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors text-sm">
              Share on Twitter
            </button>
          </div>
        </div>

        <div className="flex items-center gap-6 mb-12">
          <img
            src={profile.avatar}
            alt={profile.username}
            className="w-24 h-24 rounded-full border-4 border-purple-500/30"
          />
          <div>
            <h1 className="text-4xl font-bold text-white">{profile.name || profile.username}</h1>
            <p className="text-xl text-gray-400">@{profile.username}</p>
            {profile.bio && <p className="text-gray-300 mt-2">{profile.bio}</p>}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Developer DNA Visualization</h2>
          <DNAHelix skills={profile.skills} />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <AIReadinessScore
            score={profile.aiReadinessScore}
            rank={profile.aiReadinessRank}
            percentile={profile.aiPercentile}
          />
          <ArchetypeCard archetype={profile.archetype} />
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Top Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {profile.skills.slice(0, 12).map((skill: any) => (
              <div
                key={skill.name}
                className="p-4 bg-gradient-to-br from-black/40 to-purple-950/20 rounded-xl border border-purple-500/20 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-bold">{skill.name}</span>
                  <span className="text-purple-400 text-sm">{skill.score}</span>
                </div>
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    style={{ width: `${skill.score}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">{skill.category}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Repositories', value: profile.stats.totalRepos },
            { label: 'Total Stars', value: profile.stats.totalStars },
            { label: 'Account Age', value: `${Math.floor(profile.stats.accountAge / 365)} years` },
            { label: 'Languages', value: Object.keys(profile.stats.languageDistribution).length },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-6 bg-gradient-to-br from-black/40 to-purple-950/20 rounded-xl border border-purple-500/20 backdrop-blur-sm text-center"
            >
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Code Personality</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {Object.entries(profile.personality).map(([key, value]) => (
              <div
                key={key}
                className="p-4 bg-gradient-to-br from-black/40 to-purple-950/20 rounded-xl border border-purple-500/20 backdrop-blur-sm text-center"
              >
                <div className="text-purple-400 font-bold capitalize">{value as string}</div>
                <div className="text-sm text-gray-500 capitalize">{key}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 bg-gradient-to-br from-black/40 to-purple-950/20 rounded-2xl border border-purple-500/20 backdrop-blur-sm">
          <h2 className="text-3xl font-bold text-white mb-6">Career Trajectory</h2>
          <div className="space-y-4">
            <div>
              <div className="text-gray-400 text-sm mb-1">Trend</div>
              <div className="text-white text-lg">{profile.trajectory.trend}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Suggested Role</div>
              <div className="text-purple-400 text-xl font-bold">{profile.trajectory.suggestedRole}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-2">Skills to Learn Next</div>
              <div className="flex flex-wrap gap-2">
                {profile.trajectory.nextSkills.map((skill: string) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
