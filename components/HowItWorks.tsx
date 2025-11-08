
import React from 'react';
import { CheckmarkIcon, StarIcon } from './Icons';

const HowItWorks = () => {
  return (
    <section id="how" className="relative py-16">
      <div className="max-w-site mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="title text-3xl sm:text-4xl font-bold">How it Works</h2>
            <p className="subtitle">Create accounts, join skill-based matches, climb the ladder, and claim rewards in minutes.</p>

            <div className="grid grid-cols-3 gap-4">
              <div className="glass rounded-2xl p-4 text-center">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/30 to-pink-500/30 flex items-center justify-center mx-auto mb-3"><span className="text-sm">1</span></div>
                <div className="text-sm font-semibold">Sign Up</div>
                <div className="text-xs text-white/60">Verify & Set Profile</div>
              </div>

              <div className="glass rounded-2xl p-4 text-center">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/30 to-pink-500/30 flex items-center justify-center mx-auto mb-3"><span className="text-sm">2</span></div>
                <div className="text-sm font-semibold">Play</div>
                <div className="text-xs text-white/60">Skill-Based Matches</div>
              </div>

              <div className="glass rounded-2xl p-4 text-center">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/30 to-pink-500/30 flex items-center justify-center mx-auto mb-3"><span className="text-sm">3</span></div>
                <div className="text-sm font-semibold">Win</div>
                <div className="text-xs text-white/60">Claim Rewards</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center">
                <CheckmarkIcon />
              </div>
              <p className="text-white/80 text-sm">Zero-friction payouts via UPI, bank, or crypto.</p>
            </div>
          </div>

          <div className="neon-border rounded-2xl p-6" aria-hidden="false">
            <div className="flex items-center justify-between">
              <div className="text-white/80">Player Ladder Snapshot</div>
              <div className="tag px-2 py-1 rounded-full text-xs">Live</div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="glass rounded-xl p-4 text-center"><div className="text-2xl font-bold">1280</div><div className="text-xs text-white/60">ELO</div></div>
              <div className="glass rounded-xl p-4 text-center"><div className="text-2xl font-bold">74%</div><div className="text-xs text-white/60">Win Rate</div></div>
              <div className="glass rounded-xl p-4 text-center"><div className="text-2xl font-bold">2.1k</div><div className="text-xs text-white/60">Matches</div></div>
            </div>

            <div className="mt-6 h-40 rounded-xl bg-gradient-to-br from-violet-500/10 to-pink-500/10 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center"><div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-500/30 to-pink-500/30 blur-2xl" aria-hidden="true"></div></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-between">
                <div className="flex justify-between text-xs text-white/60"><span>Top 1%</span><span>Top 5%</span></div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full w-1/4 rounded-full bg-gradient-to-r from-violet-500 to-pink-500"></div></div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500/30 to-pink-500/30 flex items-center justify-center" aria-hidden="true">
                  <StarIcon />
                </div>
                <div className="text-sm text-white/80">Ladder Synced</div>
              </div>
              <button className="btn-outline px-4 py-2 rounded-lg text-sm btn-focus" aria-label="View full ladder">View Full Ladder</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
