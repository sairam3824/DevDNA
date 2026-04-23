# DevDNA

Analyze your GitHub profile and discover your Developer DNA.

Done with Google Antigravity.

## Features

- Interactive 3D DNA helix visualization of developer skills
- AI Readiness Score (0-100)
- Developer archetype identification
- Skill proficiency analysis
- Career trajectory predictions

## Tech Stack

- Next.js 14
- TypeScript
- Three.js
- Tailwind CSS
- GitHub API

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Environment Variables

Optional: Add `GITHUB_TOKEN` to `.env.local` for higher API rate limits.

```
GITHUB_TOKEN=your_token_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## Deploy

Deploy to Vercel with one click or use:

```bash
npm run build
npm start
```

## License

MIT
