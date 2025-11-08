
import React from 'react';
import { LogoIcon } from './Icons';

const Footer = () => {
    return (
        <footer className="relative py-12 border-t border-white/10">
            <div className="max-w-site mx-auto">
                <div className="grid md:grid-cols-4 gap-8">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center"><LogoIcon /></div>
                            <span className="font-semibold">eSports Arena</span>
                        </div>
                        <p className="subtitle text-sm">Skill-based tournaments for India. Compete. Win. Earn.</p>
                    </div>

                    <div>
                        <div className="text-sm text-white/70 mb-3">Platform</div>
                        <ul className="space-y-2 text-sm"><li><a href="#">For Players</a></li><li><a href="#">For Hosts</a></li><li><a href="#">Pricing</a></li></ul>
                    </div>

                    <div>
                        <div className="text-sm text-white/70 mb-3">Resources</div>
                        <ul className="space-y-2 text-sm"><li><a href="#">Docs</a></li><li><a href="#">Support</a></li><li><a href="#">Community</a></li></ul>
                    </div>

                    <div>
                        <div className="text-sm text-white/70 mb-3">Legal</div>
                        <ul className="space-y-2 text-sm"><li><a href="#">Terms</a></li><li><a href="#">Privacy</a></li><li><a href="#">Anti-Cheat</a></li></ul>
                    </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
                    <div>© {new Date().getFullYear()} eSports Arena. All rights reserved.</div>
                    <div className="flex items-center gap-4">
                        <a href="#" aria-label="Twitter link">Twitter</a>
                        <a href="#" aria-label="Discord link">Discord</a>
                        <a href="#" aria-label="YouTube link">YouTube</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
