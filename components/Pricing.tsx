
import React from 'react';
import { CheckmarkIcon, CheckmarkSmallIcon } from './Icons';

const Pricing = () => {
  return (
    <section id="pricing" className="relative py-16">
      <div className="max-w-site mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="title text-3xl sm:text-4xl font-bold">Simple, Transparent Pricing</h2>
            <p className="subtitle">Players pay small entry fees; creators earn from monetization. No sneaky fees.</p>

            <div className="neon-border rounded-2xl p-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="glass rounded-xl p-4"><div className="text-sm text-white/70">Player Entry</div><div className="text-2xl font-bold mt-1">₹99</div><div className="text-xs text-white/60 mt-1">One-time</div></div>
                <div className="glass rounded-xl p-4"><div className="text-sm text-white/70">Creator</div><div className="text-2xl font-bold mt-1">12%</div><div className="text-xs text-white/60 mt-1">Per payout</div></div>
                <div className="glass rounded-xl p-4"><div className="text-sm text-white/70">Host Fee</div><div className="text-2xl font-bold mt-1">0%</div><div className="text-xs text-white/60 mt-1">On prize</div></div>
                <div className="glass rounded-xl p-4"><div className="text-sm text-white/70">TTL</div><div className="text-2xl font-bold mt-1">30d</div><div className="text-xs text-white/60 mt-1">Vault</div></div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center">
                  <CheckmarkIcon />
                </div>
                <div className="text-sm text-white/80">Secure, audited, and compliant.</div>
              </div>
            </div>
          </div>

          <div className="neon-border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">Become a Host</h3>
              <span className="tag px-2 py-1 rounded-full text-xs">Free</span>
            </div>
            <p className="subtitle mt-2">Create tournaments, manage brackets, and earn 10% of entries.</p>

            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-md bg-violet-500/30 flex items-center justify-center"><CheckmarkSmallIcon /></div>Drag-and-drop bracket builder</li>
              <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-md bg-violet-500/30 flex items-center justify-center"><CheckmarkSmallIcon /></div>UGC & monetization tools</li>
              <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-md bg-violet-500/30 flex items-center justify-center"><CheckmarkSmallIcon /></div>Analytics & insights</li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <button className="btn-gradient px-5 py-3 rounded-xl font-semibold btn-focus" aria-label="Start hosting">Start Hosting</button>
              <button className="btn-outline px-5 py-3 rounded-xl font-semibold btn-focus" aria-label="View documentation">View Docs</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
