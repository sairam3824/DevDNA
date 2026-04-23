export interface Archetype {
  name: string;
  tagline: string;
  description: string;
  famousExamples: string[];
  nextEvolution: string;
}

export const ARCHETYPES: Record<string, Archetype> = {
  AI_WHISPERER: {
    name: 'The AI Whisperer',
    tagline: 'Deep in LLMs, agents, and ML',
    description: 'You speak fluent AI. Your repos are filled with transformers, embeddings, and RAG pipelines. You\'re building the future of intelligent systems.',
    famousExamples: ['Andrej Karpathy', 'Jeremy Howard', 'Harrison Chase'],
    nextEvolution: 'Master multi-agent systems and contribute to open-source AI frameworks',
  },
  FULL_STACK_ALCHEMIST: {
    name: 'The Full-Stack Alchemist',
    tagline: 'Builds everything end-to-end',
    description: 'Frontend, backend, database, deployment - you do it all. Your repos are complete products, not just code snippets.',
    famousExamples: ['Guillermo Rauch', 'Kent C. Dodds', 'Wes Bos'],
    nextEvolution: 'Specialize in system architecture or dive deep into AI integration',
  },
  SYSTEM_ARCHITECT: {
    name: 'The System Architect',
    tagline: 'Loves infrastructure and system design',
    description: 'You think in distributed systems, microservices, and scalability. Your code powers millions of requests.',
    famousExamples: ['Kelsey Hightower', 'Martin Fowler', 'Sam Newman'],
    nextEvolution: 'Lead platform engineering or explore edge computing',
  },
  OPEN_SOURCE_GUARDIAN: {
    name: 'The Open Source Guardian',
    tagline: 'Prolific contributor',
    description: 'Your GitHub is a garden of stars. You maintain libraries that thousands depend on. Open source is your passion.',
    famousExamples: ['Evan You', 'Rich Harris', 'Dan Abramov'],
    nextEvolution: 'Start your own framework or join a major open-source foundation',
  },
  SPEEDRUNNER: {
    name: 'The Speedrunner',
    tagline: 'Ships fast, many repos, rapid iteration',
    description: 'You move at lightning speed. New repo every week. Ship first, perfect later. Your velocity is unmatched.',
    famousExamples: ['Pieter Levels', 'Danny Postma', 'Marc Lou'],
    nextEvolution: 'Focus on one product and scale it to profitability',
  },
  RESEARCH_SCHOLAR: {
    name: 'The Research Scholar',
    tagline: 'Academic repos, papers, notebooks',
    description: 'Your repos read like research papers. Jupyter notebooks, experiments, and citations. You push the boundaries of knowledge.',
    famousExamples: ['François Chollet', 'Yann LeCun', 'Ian Goodfellow'],
    nextEvolution: 'Publish breakthrough research or transition to industry R&D',
  },
  CREATIVE_CODER: {
    name: 'The Creative Coder',
    tagline: 'Visualizations, games, generative art',
    description: 'Code is your canvas. You create beautiful, interactive experiences. Your work makes people say "wow".',
    famousExamples: ['Joshua Davis', 'Daniel Shiffman', 'Matt DesLauriers'],
    nextEvolution: 'Explore WebGL/Three.js or create an indie game',
  },
  DEVOPS_NINJA: {
    name: 'The DevOps Ninja',
    tagline: 'CI/CD, Docker, Kubernetes, cloud',
    description: 'You automate everything. Infrastructure as code is your mantra. Deployments are smooth because of you.',
    famousExamples: ['Kelsey Hightower', 'Jessie Frazelle', 'Brendan Burns'],
    nextEvolution: 'Master platform engineering or explore GitOps at scale',
  },
  DATA_SCULPTOR: {
    name: 'The Data Sculptor',
    tagline: 'Data pipelines, analytics, visualization',
    description: 'You turn raw data into insights. Pandas, SQL, and dashboards are your tools. You make data tell stories.',
    famousExamples: ['Wes McKinney', 'Jake VanderPlas', 'Hadley Wickham'],
    nextEvolution: 'Build real-time data platforms or transition to ML engineering',
  },
  MOBILE_CRAFTSMAN: {
    name: 'The Mobile Craftsman',
    tagline: 'React Native, Flutter, Swift, Kotlin',
    description: 'You build apps that live in pockets. Native performance, smooth animations, delightful UX.',
    famousExamples: ['Evan Bacon', 'Simon Grimm', 'Matej Rešetár'],
    nextEvolution: 'Master cross-platform architecture or explore AR/VR',
  },
  SECURITY_SENTINEL: {
    name: 'The Security Sentinel',
    tagline: 'Security tools, crypto, pentesting',
    description: 'You find vulnerabilities before the bad guys do. Your code protects millions. Security is not optional.',
    famousExamples: ['Troy Hunt', 'Katie Moussouris', 'Tavis Ormandy'],
    nextEvolution: 'Lead security architecture or start a bug bounty program',
  },
  VIBE_CODER: {
    name: 'The Vibe Coder',
    tagline: 'AI-assisted development, modern tools',
    description: 'You embrace AI pair programming. Modern tools are your co-pilots. You ship products in days, not months.',
    famousExamples: ['sairam3824', 'Pieter Levels', 'Danny Postma'],
    nextEvolution: 'Build AI-native products or create content about AI-assisted development',
  },
};
