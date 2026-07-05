import React from 'react';

export default function Home() {
  const videos = [
    {
      title: "Stop Lagging: Use This Free Microsoft Approved PC Optimizer!",
      url: "http://www.youtube.com/watch?v=Litp1hHc1oM",
      emoji: "🚀"
    },
    {
      title: "TCP Optimizer 2026: The Ultimate Settings for Zero Input Delay & Low Ping",
      url: "http://www.youtube.com/watch?v=S2lh-cYPm3g",
      emoji: "⚡"
    },
    {
      title: "Fix RAM Lag & FPS Drops – Make Games Use Full Memory",
      url: "http://www.youtube.com/watch?v=XFWkGPdDR70",
      emoji: "🎮"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-zinc-100 font-sans antialiased selection:bg-purple-500/30">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-28 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
          🎬 Video Editor & Designer
        </div>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
          Hi, I'm Daim <span className="animate-pulse text-purple-500">⚡</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          19-Year-Old Gaming Video Editor, Graphic Designer, & Tech Content Creator behind <span className="text-white font-semibold">Solix Guides</span>.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="https://www.youtube.com/@solixguides" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-red-600/20 flex items-center gap-2"
          >
            <span>📺</span> Subscribe to Solix Guides
          </a>
          <a 
            href="#contact" 
            className="bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-bold px-8 py-3.5 rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 border border-zinc-800 flex items-center gap-2"
          >
            <span>✉️</span> Let's Work
          </a>
        </div>
      </section>

      {/* Featured Channel Section */}
      <section className="max-w-5xl mx-auto px-6 py-8">
        <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-8 md:p-10 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <span className="p-2 bg-zinc-800 rounded-lg text-xl">💻</span> Solix Guides Channel
            </h2>
            <p className="text-zinc-400 max-w-2xl mb-6 leading-relaxed">
              I build custom optimization guides to help gamers fix aggressive micro-stutters, boost frame rates, and tweak Windows for absolute zero input delay.
            </p>
            <a 
              href="https://www.youtube.com/@solixguides"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 font-bold transition-colors inline-flex items-center gap-2 group text-sm tracking-wide uppercase"
            >
              Open Channel Page <span className="group-hover:translate-x-1 transition-transform">➔</span>
            </a>
          </div>
        </div>
      </section>

      {/* Work Showcase */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center gap-3 mb-8 border-b border-zinc-800/60 pb-4">
          <span className="text-2xl">🎬</span>
          <h2 className="text-3xl font-black tracking-tight">Featured Guides & Edits</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <a 
              key={index} 
              href={video.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group block bg-zinc-900/30 border border-zinc-800 rounded-xl p-6 hover:border-purple-500/40 hover:bg-zinc-900/60 transition-all duration-200 flex flex-col justify-between min-h-[180px]"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-xl mb-4 group-hover:bg-purple-500/10 group-hover:text-purple-400 transition-colors">
                  {video.emoji}
                </div>
                <h3 className="font-bold text-zinc-200 group-hover:text-white transition-colors leading-snug line-clamp-3">
                  {video.title}
                </h3>
              </div>
              <span className="text-xs text-purple-400/80 font-semibold tracking-wider uppercase mt-6 block group-hover:text-purple-400">
                Watch on YouTube ➔
              </span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-20 mb-8 border-b border-zinc-800/60 pb-4">
          <span className="text-2xl">🎨</span>
          <h2 className="text-3xl font-black tracking-tight">Graphic Design Works</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-xl mb-4">🖼️</div>
            <h3 className="text-xl font-bold mb-2 text-zinc-100">YouTube Thumbnails</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              High-CTR tech and gaming thumbnails optimized purely for click conversion and visual clarity.
            </p>
          </div>
          <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-xl mb-4">👑</div>
            <h3 className="text-xl font-bold mb-2 text-zinc-100">Gaming Banners & Branding</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Clean visual layouts, avatars, and header branding custom-built for content creators.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-black tracking-tight mb-3">Let's Secure a Project 🤝</h2>
        <p className="text-zinc-400 max-w-md mx-auto mb-8">For business inquiries, editing slots, or asset designs, reach me directly here:</p>
        
        <div className="max-w-md mx-auto">
          <a 
            href="mailto:daimshakeel434@gmail.com"
            className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-4 rounded-xl text-base transition duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-purple-600/10 border border-purple-500/20"
          >
            📧 daimshakeel434@gmail.com
          </a>
        </div>
      </section>
    </div>
  );
}