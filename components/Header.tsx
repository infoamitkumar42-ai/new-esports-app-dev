
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogoIcon } from './Icons';
import { handleSignOut } from '../data/supabase/auth';

const Header = () => {
  const { session } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="max-w-site mx-auto">
        <nav className="mt-4 flex items-center justify-between rounded-2xl glass px-4 py-3" aria-label="Main navigation">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shadow-neon" aria-hidden="true">
              <LogoIcon />
            </div>
            <a href="#" className="font-semibold tracking-tight text-white/90">eSports Arena</a>
            <span className="hidden md:flex items-center gap-2 ml-4 text-xs tag">India • Next-Gen</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-white/80" role="menubar" aria-hidden="false">
            <a href="#features" className="hover:text-white transition" role="menuitem">Features</a>
            <a href="#tournaments" className="hover:text-white transition" role="menuitem">Tournaments</a>
            <a href="#how" className="hover:text-white transition" role="menuitem">How it Works</a>
            <a href="#pricing" className="hover:text-white transition" role="menuitem">Pricing</a>
          </div>

          <div className="flex items-center gap-3">
            {session ? (
              <>
                <a href="#/dashboard" className="btn-outline text-sm px-4 py-2 rounded-xl btn-focus">Dashboard</a>
                <button onClick={handleSignOut} className="btn-gradient text-sm px-4 py-2 rounded-xl btn-focus">Sign Out</button>
              </>
            ) : (
              <>
                <a href="#/auth" className="btn-outline text-sm px-4 py-2 rounded-xl btn-focus">Sign In</a>
                <a href="#/auth" className="btn-gradient text-sm px-4 py-2 rounded-xl btn-focus">Get Started</a>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
