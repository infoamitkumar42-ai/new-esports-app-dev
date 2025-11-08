
import React from 'react';
import NebulaCanvas from './NebulaCanvas';
import { PlusIcon, CheckmarkIcon } from './Icons';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-20 overflow-hidden">
      <NebulaCanvas />

      <div className="max-w-site mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 tag px-3 py-1 rounded-full text-xs" aria-hidden="true">
              <span className="w-2 h-2 bg-violet-400 rounded-full" style={{ position: 'relative' }}></span>
              Live tournaments now <span className="text-white/60"> • 128 active</span>
            </div>

            <h1 className="title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight glow-text">
              India’s Biggest Skill-Based Gaming Arena
            </h1>

            <p className="subtitle text-lg text-muted-strong">
              Compete. Win. Earn Real Cash Rewards. Transparent brackets, fair matchmaking, and prize pools up to ₹5L+.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#join" role="button" aria-label="Join as player" className="btn-gradient px-6 py-3 rounded-xl font-semibold btn-focus shadow-neon">Join as Player</a>
              <a href="#host" role="button" aria-label="Host tournament" className="btn-outline px-6 py-3 rounded-xl font-semibold btn-focus">Host Tournament</a>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                <img loading="lazy" className="w-9 h-9 rounded-full border border-white/20" src="https://i.pravatar.cc/40?img=1" alt="Player avatar 1" />
                <img loading="lazy" className="w-9 h-9 rounded-full border border-white/20" src="https://i.pravatar.cc/40?img=5" alt="Player avatar 2" />
                <img loading="lazy" className="w-9 h-9 rounded-full border border-white/20" src="https://i.pravatar.cc/40?img=8" alt="Player avatar 3" />
                <div className="w-9 h-9 rounded-full border border-white/20 bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-xs">+9k</div>
              </div>
              <p className="text-white/70 text-sm">Trusted by 1.2M+ gamers. Avg. prize-to-entry: ₹150+</p>
            </div>
          </div>

          <div className="relative">
            <div className="neon-border rounded-2xl p-6 shadow-neon" role="region" aria-label="Next live tournament panel">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm">Next Live Tournament</p>
                  <h3 className="title text-2xl mt-1">Valorant: Pro League</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/30 to-pink-500/30 flex items-center justify-center" aria-hidden="true">
                  <PlusIcon />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold">₹4.2L</div>
                  <div className="text-xs text-white/70">Prize Pool</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold">64</div>
                  <div className="text-xs text-white/70">Teams</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold">16:00</div>
                  <div className="text-xs text-white/70">Start Time</div>
                </div>
              </div>

              <div className="mt-6">
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-violet-500 to-pink-500"></div>
                </div>
                <div className="flex justify-between text-xs text-white/60 mt-2">
                  <span>Matchmaking</span><span>78% Complete</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center" aria-hidden="true">
                    <CheckmarkIcon />
                  </div>
                  <div className="text-sm text-white/80">Fair Matchmaking</div>
                </div>
                <button className="btn-gradient px-4 py-2 rounded-lg text-sm btn-focus" aria-label="Join queue">Join Queue</button>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl bg-gradient-to-br from-violet-500/20 to-pink-500/20 blur-2xl" aria-hidden="true"></div>
            <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-gradient-to-br from-pink-500/20 to-violet-500/20 blur-2xl" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
