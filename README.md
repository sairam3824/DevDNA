<![CDATA[<div align="center">

# 🧬 DevDNA

**Decode your Developer DNA from your GitHub profile.**

AI-powered analysis that scans your repositories, languages, and contribution patterns to reveal your unique developer identity — visualized as an interactive 3D DNA helix.

[![MIT License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.183-black?logo=three.js)](https://threejs.org/)
[![Built with Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-blueviolet?logo=anthropic)](https://claude.ai)

[Live Demo](https://devdna.vercel.app) · [Report Bug](https://github.com/sairam3824/DevDNA/issues) · [Request Feature](https://github.com/sairam3824/DevDNA/issues)

</div>

---

## 📸 Overview

DevDNA takes any GitHub username and performs a deep analysis of the user's public profile — repositories, languages, topics, contribution patterns, and README contents — to generate a comprehensive developer identity profile. The results are presented through a visually stunning interface featuring an interactive 3D DNA helix built with Three.js.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌀 **Interactive 3D DNA Helix** | Your skills rendered as a rotating double helix using React Three Fiber & Three.js |
| 🤖 **AI Readiness Score** | A 0–100 score measuring how prepared you are for the GenAI era |
| 🧠 **Developer Archetype** | Classifies you into one of 12 archetypes (AI Whisperer, Full-Stack Alchemist, Speedrunner, etc.) |
| 📊 **Skill Breakdown** | Detailed breakdown across languages, frameworks, DevOps, data, AI/ML, and more |
| 🎯 **Career Trajectory** | AI-predicted ideal role, trending direction, and recommended next skills |
| 🧩 **Code Personality** | Four-axis personality profile: Consistency, Collaboration, Diversity, Productivity |
| 🔗 **Shareable Profile** | Unique `/<username>` profile URL optimized for sharing on social media |
| ⚡ **Real-time Analysis** | Server-side GitHub API integration with Octokit for fast, accurate data fetching |

---

## 🏗️ Architecture

```
devdna/
├── app/
│   ├── page.tsx                 # Landing page with username input
│   ├── [username]/
│   │   ├── page.tsx             # Dynamic profile page (SSR)
│   │   └── loading.tsx          # Loading skeleton
│   └── api/
│       └── analyze/             # API route — GitHub data fetching & analysis
├── components/
│   ├── DNAHelix.tsx             # 3D DNA helix visualization (Three.js)
│   ├── AIReadinessScore.tsx     # AI readiness gauge component
│   ├── ArchetypeCard.tsx        # Developer archetype display
│   └── UsernameInput.tsx        # Search input with navigation
├── lib/
│   ├── analyzer.ts              # Core analysis engine
│   ├── archetypes.ts            # 12 developer archetype definitions
│   ├── constants.ts             # Skill categories & language/topic mappings
│   ├── github.ts                # GitHub API client (Octokit)
│   └── scoring.ts               # Skill scoring & AI readiness algorithms
└── public/                      # Static assets
```

---

## 🧠 The 12 Developer Archetypes

| Archetype | Tagline |
|---|---|
| 🤖 AI Whisperer | Deep in LLMs, agents, and ML |
| ⚗️ Full-Stack Alchemist | Builds everything end-to-end |
| 🏛️ System Architect | Loves infrastructure and system design |
| 🛡️ Open Source Guardian | Prolific open-source contributor |
| 🏃 Speedrunner | Ships fast, many repos, rapid iteration |
| 📚 Research Scholar | Academic repos, papers, notebooks |
| 🎨 Creative Coder | Visualizations, games, generative art |
| 🥷 DevOps Ninja | CI/CD, Docker, Kubernetes, cloud |
| 📈 Data Sculptor | Data pipelines, analytics, visualization |
| 📱 Mobile Craftsman | React Native, Flutter, Swift, Kotlin |
| 🔐 Security Sentinel | Security tools, crypto, pentesting |
| 🎵 Vibe Coder | AI-assisted development, modern tools |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18 or higher
- **npm** (comes with Node.js)
- **GitHub Personal Access Token** _(optional, but recommended for higher API rate limits)_

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sairam3824/DevDNA.git
   cd DevDNA
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy the example env file and add your GitHub token:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```env
   # Optional: GitHub Personal Access Token for higher rate limits
   # Get one from: https://github.com/settings/tokens
   GITHUB_TOKEN=your_github_pat_here
   
   # Base URL for the application
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser** at [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router, React Server Components) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **3D Visualization** | [Three.js](https://threejs.org/) + [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) + [Drei](https://github.com/pmndrs/drei) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) |
| **GitHub API** | [Octokit](https://github.com/octokit/octokit.js) |
| **Deployment** | [Vercel](https://vercel.com/) |

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add the following environment variable (optional):
   - `GITHUB_TOKEN` — your GitHub Personal Access Token
4. Deploy — Vercel auto-detects Next.js and handles the rest

### Manual

```bash
npm run build
npm start
```

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with [Claude Code](https://claude.ai) ⚡


</div>
]]>
