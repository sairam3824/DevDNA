import { AI_KEYWORDS } from './constants';

export interface Skill {
  name: string;
  category: string;
  score: number;
  repos: string[];
}

export function calculateSkillScore(
  repoCount: number,
  totalStars: number,
  avgRecency: number, // days since last update
  commitFrequency: number
): number {
  // Normalize factors
  const repoScore = Math.min(repoCount * 10, 40); // Max 40 points
  const starScore = Math.min(Math.log10(totalStars + 1) * 10, 30); // Max 30 points
  const recencyScore = Math.max(0, 20 - avgRecency / 30); // Max 20 points, decay over time
  const commitScore = Math.min(commitFrequency / 10, 10); // Max 10 points

  return Math.min(Math.round(repoScore + starScore + recencyScore + commitScore), 100);
}

export function calculateAIReadinessScore(
  skills: Skill[],
  readmes: Array<{ repo: string; content: string }>,
  repos: any[]
): number {
  let score = 0;

  // Check for AI/ML skills (40 points max)
  const aiSkills = skills.filter(s => s.category === 'AI/ML');
  const aiSkillScore = Math.min(aiSkills.length * 5, 40);
  score += aiSkillScore;

  // Check README content for AI keywords (30 points max)
  let keywordMatches = 0;
  readmes.forEach(({ content }) => {
    const lowerContent = content.toLowerCase();
    AI_KEYWORDS.forEach(keyword => {
      if (lowerContent.includes(keyword.toLowerCase())) {
        keywordMatches++;
      }
    });
  });
  const keywordScore = Math.min(keywordMatches * 2, 30);
  score += keywordScore;

  // Check for AI-related topics (20 points max)
  let aiTopicCount = 0;
  repos.forEach(repo => {
    const aiTopics = repo.topics?.filter((t: string) =>
      AI_KEYWORDS.some(k => t.toLowerCase().includes(k.toLowerCase()))
    ) || [];
    aiTopicCount += aiTopics.length;
  });
  const topicScore = Math.min(aiTopicCount * 3, 20);
  score += topicScore;

  // Recency bonus (10 points max) - recent AI repos score higher
  const recentAIRepos = repos.filter(repo => {
    const daysSinceUpdate = (Date.now() - new Date(repo.updated_at).getTime()) / (1000 * 60 * 60 * 24);
    const hasAITopics = repo.topics?.some((t: string) =>
      AI_KEYWORDS.some(k => t.toLowerCase().includes(k.toLowerCase()))
    );
    return daysSinceUpdate < 180 && hasAITopics; // Updated in last 6 months
  });
  const recencyBonus = Math.min(recentAIRepos.length * 2, 10);
  score += recencyBonus;

  return Math.min(Math.round(score), 100);
}

export function getAIReadinessRank(score: number): string {
  if (score >= 81) return 'AI Visionary';
  if (score >= 61) return 'AI Architect';
  if (score >= 41) return 'AI Builder';
  if (score >= 21) return 'AI Explorer';
  return 'AI Novice';
}

export function calculatePercentile(score: number): number {
  // Simulated percentile based on score distribution
  // In production, this would query actual user data
  if (score >= 90) return 99;
  if (score >= 80) return 95;
  if (score >= 70) return 85;
  if (score >= 60) return 70;
  if (score >= 50) return 50;
  if (score >= 40) return 30;
  if (score >= 30) return 15;
  return 5;
}
