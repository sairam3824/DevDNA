// Skill mappings and color schemes

export const SKILL_CATEGORIES = {
  LANGUAGES: 'Languages',
  FRAMEWORKS: 'Frameworks',
  AI_ML: 'AI/ML',
  DEVOPS: 'DevOps',
  DATA: 'Data',
  FRONTEND: 'Frontend',
  BACKEND: 'Backend',
  MOBILE: 'Mobile',
} as const;

export const CATEGORY_COLORS = {
  [SKILL_CATEGORIES.LANGUAGES]: '#3B82F6',
  [SKILL_CATEGORIES.FRAMEWORKS]: '#10B981',
  [SKILL_CATEGORIES.AI_ML]: '#8B5CF6',
  [SKILL_CATEGORIES.DEVOPS]: '#EF4444',
  [SKILL_CATEGORIES.DATA]: '#F59E0B',
  [SKILL_CATEGORIES.FRONTEND]: '#EC4899',
  [SKILL_CATEGORIES.BACKEND]: '#06B6D4',
  [SKILL_CATEGORIES.MOBILE]: '#A855F7',
} as const;

export const LANGUAGE_MAPPINGS: Record<string, string> = {
  JavaScript: SKILL_CATEGORIES.LANGUAGES,
  TypeScript: SKILL_CATEGORIES.LANGUAGES,
  Python: SKILL_CATEGORIES.LANGUAGES,
  Java: SKILL_CATEGORIES.LANGUAGES,
  Go: SKILL_CATEGORIES.LANGUAGES,
  Rust: SKILL_CATEGORIES.LANGUAGES,
  Ruby: SKILL_CATEGORIES.LANGUAGES,
  PHP: SKILL_CATEGORIES.LANGUAGES,
  'C++': SKILL_CATEGORIES.LANGUAGES,
  C: SKILL_CATEGORIES.LANGUAGES,
  'C#': SKILL_CATEGORIES.LANGUAGES,
  Swift: SKILL_CATEGORIES.MOBILE,
  Kotlin: SKILL_CATEGORIES.MOBILE,
  Dart: SKILL_CATEGORIES.MOBILE,
};

export const TOPIC_MAPPINGS: Record<string, string> = {
  // AI/ML
  tensorflow: SKILL_CATEGORIES.AI_ML,
  pytorch: SKILL_CATEGORIES.AI_ML,
  'machine-learning': SKILL_CATEGORIES.AI_ML,
  'deep-learning': SKILL_CATEGORIES.AI_ML,
  langchain: SKILL_CATEGORIES.AI_ML,
  openai: SKILL_CATEGORIES.AI_ML,
  anthropic: SKILL_CATEGORIES.AI_ML,
  llm: SKILL_CATEGORIES.AI_ML,
  'artificial-intelligence': SKILL_CATEGORIES.AI_ML,
  transformers: SKILL_CATEGORIES.AI_ML,
  huggingface: SKILL_CATEGORIES.AI_ML,
  
  // Frontend
  react: SKILL_CATEGORIES.FRONTEND,
  vue: SKILL_CATEGORIES.FRONTEND,
  angular: SKILL_CATEGORIES.FRONTEND,
  nextjs: SKILL_CATEGORIES.FRONTEND,
  svelte: SKILL_CATEGORIES.FRONTEND,
  
  // Backend
  nodejs: SKILL_CATEGORIES.BACKEND,
  express: SKILL_CATEGORIES.BACKEND,
  fastapi: SKILL_CATEGORIES.BACKEND,
  django: SKILL_CATEGORIES.BACKEND,
  flask: SKILL_CATEGORIES.BACKEND,
  
  // DevOps
  docker: SKILL_CATEGORIES.DEVOPS,
  kubernetes: SKILL_CATEGORIES.DEVOPS,
  aws: SKILL_CATEGORIES.DEVOPS,
  azure: SKILL_CATEGORIES.DEVOPS,
  gcp: SKILL_CATEGORIES.DEVOPS,
  terraform: SKILL_CATEGORIES.DEVOPS,
  
  // Data
  pandas: SKILL_CATEGORIES.DATA,
  numpy: SKILL_CATEGORIES.DATA,
  'data-science': SKILL_CATEGORIES.DATA,
  analytics: SKILL_CATEGORIES.DATA,
};

export const AI_KEYWORDS = [
  'tensorflow', 'pytorch', 'langchain', 'llamaindex', 'openai', 'anthropic',
  'huggingface', 'transformers', 'sklearn', 'scikit-learn', 'numpy', 'pandas',
  'RAG', 'agent', 'MCP', 'fine-tuning', 'embedding', 'vector', 'LLM', 'GPT',
  'Claude', 'prompt', 'neural', 'model', 'training', 'inference'
];
