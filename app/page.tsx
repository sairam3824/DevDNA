import UsernameInput from '@/components/UsernameInput';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-purple-950/10 to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center space-y-8 mb-20">
          <div className="inline-block">
            <h1 className="text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Developer DNA
            </h1>
          </div>
          
          <p className="text-2xl text-gray-400 max-w-3xl mx-auto">
            AI-powered analysis of your GitHub identity. Visualize your skills as an interactive 3D DNA helix.
          </p>
        </div>

        <div className="mb-20">
          <UsernameInput />
        </div>

        <div className="max-w-5xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Enter Username',
                description: 'Type any GitHub username to begin the analysis',
              },
              {
                step: '2',
                title: 'AI Analyzes',
                description: 'We scan repos, commits, languages, and contribution patterns',
              },
              {
                step: '3',
                title: 'Get Your DNA',
                description: 'See your developer identity as a stunning 3D visualization',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 bg-gradient-to-br from-black/40 to-purple-950/20 rounded-2xl border border-purple-500/20 backdrop-blur-sm text-center"
              >
                <div className="text-4xl font-bold text-purple-400 mb-4">Step {item.step}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Interactive 3D DNA Helix', desc: 'Your skills visualized as a rotating double helix' },
              { title: 'AI Readiness Score', desc: 'How ready are you for the GenAI era? (0-100)' },
              { title: 'Developer Archetype', desc: 'Discover which of 12 developer types you are' },
              { title: 'Skill Breakdown', desc: 'Languages, frameworks, and technologies you master' },
              { title: 'Career Trajectory', desc: 'AI predicts your ideal role and next skills' },
              { title: 'Shareable Profile', desc: 'Beautiful profile page optimized for sharing' },
            ].map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-4 p-6 bg-gradient-to-br from-black/40 to-purple-950/20 rounded-xl border border-purple-500/20 backdrop-blur-sm"
              >
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-6">Example Profile</h2>
          <Link
            href="/sairam3824"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl hover:border-purple-500 transition-all group"
          >
            <div className="text-left">
              <div className="text-white font-bold group-hover:text-purple-400 transition-colors">
                sairam3824
              </div>
              <div className="text-sm text-gray-400">Creator of DevDNA</div>
            </div>
          </Link>
        </div>

        <div className="mt-20 text-center text-gray-500 text-sm space-y-4">
          <p>Built with ❤️ by <Link href="/sairam3824" className="text-purple-400 hover:text-purple-300 font-medium">sairam3824</Link></p>
          <div className="flex justify-center gap-6">
            <a href="https://github.com/sairam3824/devdna" className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1" target="_blank" rel="noopener noreferrer">
              <span>View Source</span>
            </a>
            <span className="text-gray-700">•</span>
            <a href="https://github.com/sairam3824/devdna" className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1" target="_blank" rel="noopener noreferrer">
              <span>Star on GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
