import {
  SKILL_CATEGORIES,
  LANGUAGE_MAPPINGS,
  TOPIC_MAPPINGS,
  CATEGORY_COLORS,
} from './constants';
import { ARCHETYPES } from './archetypes';
import { calculateSkillScore, calculateAIReadinessScore, getAIReadinessRank, calculatePercentile, Skill } from './scoring';

export interface DNAProfile {
  username: string;
  avatar: string;
  name: string | null;
  bio: string | null;
  skills: Skill[];
  aiReadinessScore: number;
  aiReadinessRank: string;
  aiPercentile: number;
  archetype: typeof ARCHETYPES[keyof typeof ARCHETYPES];
  stats: {
    totalRepos: number;
    totalStars: number;
    totalCommits: number;
    languageDistribution: Record<string, number>;
    accountAge: number;
  };
  personality: {
    consistency: 'Consistent' | 'Bursty';
    collaboration: 'Solo' | 'Collaborative';
    diversity: 'Generalist' | 'Specialist';
    productivity: 'Builder' | 'Perfectionist';
  };
  trajectory: {
    trend: string;
    suggestedRole: string;
    nextSkills: string[];
  };
}

export function analyzeGitHubData(data: any): DNAProfile {
  const { user, repos, readmes } = data;

  // Extract skills
  const skillMap = new Map<string, Skill>();

  // Process languages
  repos.forEach((repo: any) => {
    if (repo.language) {
      const category = LANGUAGE_MAPPINGS[repo.language] || SKILL_CATEGORIES.LANGUAGES;
      const existing = skillMap.get(repo.language);
      
      if (existing) {
        existing.repos.push(repo.name);
      } else {
        skillMap.set(repo.language, {
          name: repo.language,
          category,
          score: 0,
          repos: [repo.name],
        });
      }
    }

    // Process topics
    repo.topics?.forEach((topic: string) => {
      const category = TOPIC_MAPPINGS[topic];
      if (category) {
        const existing = skillMap.get(topic);
        if (existing) {
          existing.repos.push(repo.name);
        } else {
          skillMap.set(topic, {
            name: topic,
            category,
            score: 0,
            repos: [repo.name],
          });
        }
      }
    });
  });

  // Calculate scores for each skill
  const skills: Skill[] = Array.from(skillMap.values()).map(skill => {
    const skillRepos = repos.filter((r: any) =>
      skill.repos.includes(r.name)
    );
    
    const totalStars = skillRepos.reduce((sum: number, r: any) => sum + r.stargazers_count, 0);
    const avgRecency = skillRepos.reduce((sum: number, r: any) => {
      const days = (Date.now() - new Date(r.updated_at).getTime()) / (1000 * 60 * 60 * 24);
      return sum + days;
    }, 0) / skillRepos.length;
    
    const score = calculateSkillScore(
      skillRepos.length,
      totalStars,
      avgRecency,
      skillRepos.length * 10 // Simplified commit frequency
    );

    return { ...skill, score };
  });

  // Sort skills by score
  skills.sort((a, b) => b.score - a.score);

  // Calculate AI Readiness Score
  const aiReadinessScore = calculateAIReadinessScore(skills, readmes, repos);
  const aiReadinessRank = getAIReadinessRank(aiReadinessScore);
  const aiPercentile = calculatePercentile(aiReadinessScore);

  // Determine archetype
  const archetype = determineArchetype(skills, repos, aiReadinessScore);

  // Calculate stats
  const totalStars = repos.reduce((sum: number, r: any) => sum + r.stargazers_count, 0);
  const languageDistribution: Record<string, number> = {};
  
  repos.forEach((repo: any) => {
    if (repo.languages) {
      Object.entries(repo.languages).forEach(([lang, bytes]) => {
        languageDistribution[lang] = (languageDistribution[lang] || 0) + (bytes as number);
      });
    }
  });

  const accountAge = Math.floor(
    (Date.now() - new Date(user.created_at).getTime()) / (1000 * 60 * 60 * 24)
  );

  // Determine personality traits
  const personality = determinePersonality(repos, skills);

  // Predict trajectory
  const trajectory = predictTrajectory(skills, repos);

  return {
    username: user.login,
    avatar: user.avatar_url,
    name: user.name,
    bio: user.bio,
    skills,
    aiReadinessScore,
    aiReadinessRank,
    aiPercentile,
    archetype,
    stats: {
      totalRepos: repos.length,
      totalStars,
      totalCommits: repos.length * 50, // Simplified
      languageDistribution,
      accountAge,
    },
    personality,
    trajectory,
  };
}

function determineArchetype(skills: Skill[], repos: any[], aiScore: number) {
  const categoryScores: Record<string, number> = {};
  
  skills.forEach(skill => {
    categoryScores[skill.category] = (categoryScores[skill.category] || 0) + skill.score;
  });

  const totalScore = Object.values(categoryScores).reduce((a, b) => a + b, 0);
  const categoryPercentages: Record<string, number> = {};
  
  Object.entries(categoryScores).forEach(([cat, score]) => {
    categoryPercentages[cat] = (score / totalScore) * 100;
  });

  // Determine archetype based on patterns
  if (aiScore >= 60) return ARCHETYPES.AI_WHISPERER;
  if (categoryPercentages[SKILL_CATEGORIES.DEVOPS] >= 30) return ARCHETYPES.DEVOPS_NINJA;
  if (categoryPercentages[SKILL_CATEGORIES.DATA] >= 30) return ARCHETYPES.DATA_SCULPTOR;
  if (categoryPercentages[SKILL_CATEGORIES.MOBILE] >= 30) return ARCHETYPES.MOBILE_CRAFTSMAN;
  
  const hasStarredRepo = repos.some((r: any) => r.stargazers_count > 100);
  if (hasStarredRepo) return ARCHETYPES.OPEN_SOURCE_GUARDIAN;
  
  const recentRepos = repos.filter((r: any) => {
    const days = (Date.now() - new Date(r.created_at).getTime()) / (1000 * 60 * 60 * 24);
    return days < 30;
  });
  if (recentRepos.length >= 5) return ARCHETYPES.SPEEDRUNNER;
  
  if (categoryPercentages[SKILL_CATEGORIES.FRONTEND] >= 30 && 
      categoryPercentages[SKILL_CATEGORIES.BACKEND] >= 20) {
    return ARCHETYPES.FULL_STACK_ALCHEMIST;
  }
  
  if (repos.length > 50) return ARCHETYPES.VIBE_CODER;
  
  return ARCHETYPES.FULL_STACK_ALCHEMIST;
}

function determinePersonality(repos: any[], skills: Skill[]) {
  const avgDaysBetweenRepos = repos.length > 1
    ? (Date.now() - new Date(repos[repos.length - 1].created_at).getTime()) / 
      (1000 * 60 * 60 * 24 * repos.length)
    : 0;

  const uniqueLanguages = new Set(skills.filter(s => 
    s.category === SKILL_CATEGORIES.LANGUAGES
  ).map(s => s.name)).size;

  return {
    consistency: avgDaysBetweenRepos < 30 ? 'Consistent' : 'Bursty',
    collaboration: repos.some((r: any) => r.forks_count > 5) ? 'Collaborative' : 'Solo',
    diversity: uniqueLanguages >= 5 ? 'Generalist' : 'Specialist',
    productivity: repos.length > 30 ? 'Builder' : 'Perfectionist',
  } as const;
}

function predictTrajectory(skills: Skill[], repos: any[]) {
  const topSkills = skills.slice(0, 5).map(s => s.name);
  const hasAI = skills.some(s => s.category === SKILL_CATEGORIES.AI_ML);
  const hasFrontend = skills.some(s => s.category === SKILL_CATEGORIES.FRONTEND);
  const hasBackend = skills.some(s => s.category === SKILL_CATEGORIES.BACKEND);

  let suggestedRole = 'Software Engineer';
  let trend = 'Building diverse projects';
  const nextSkills: string[] = [];

  if (hasAI) {
    suggestedRole = 'GenAI Engineer / ML Engineer';
    trend = 'Moving towards AI/ML specialization';
    nextSkills.push('Vector Databases', 'LangChain', 'Fine-tuning');
  } else if (hasFrontend && hasBackend) {
    suggestedRole = 'Full-Stack Engineer';
    trend = 'Mastering end-to-end development';
    nextSkills.push('System Design', 'Cloud Architecture', 'AI Integration');
  } else if (hasFrontend) {
    suggestedRole = 'Frontend Engineer';
    nextSkills.push('Three.js', 'WebGL', 'Backend Development');
  } else if (hasBackend) {
    suggestedRole = 'Backend Engineer';
    nextSkills.push('Microservices', 'Kubernetes', 'Frontend Frameworks');
  }

  return { trend, suggestedRole, nextSkills };
}
