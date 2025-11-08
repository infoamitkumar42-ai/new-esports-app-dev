
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
    fetchActiveTournaments, 
    fetchPlayerProfile,
    fetchPlayerStats,
    fetchRecentMatches,
    Tournament,
    PlayerProfile,
    PlayerStats,
    RecentMatch
} from '../data/supabase/api';
import { handleJoinTournament } from '../actions/join-tournament';
import ProfileSettings from './ProfileSettings';

type DashboardView = 'dashboard' | 'settings';

const Dashboard = () => {
    const { session, user } = useAuth();
    const [activeView, setActiveView] = useState<DashboardView>('dashboard');
    const [tournaments, setTournaments] = useState<Tournament[]>([]);
    const [profile, setProfile] = useState<PlayerProfile | null>(null);
    const [stats, setStats] = useState<PlayerStats | null>(null);
    const [recentMatches, setRecentMatches] = useState<RecentMatch[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!session || !user) {
             // Not logged in, redirect to auth page
            window.location.hash = '#/auth';
            return;
        }

        const loadDashboardData = async () => {
            setLoading(true);
            setError(null);
            try {
                // Fetch all data concurrently
                const [tourneyData, profileData, statsData, matchesData] = await Promise.all([
                    fetchActiveTournaments(),
                    fetchPlayerProfile(user.id),
                    fetchPlayerStats(user.id),
                    fetchRecentMatches(user.id)
                ]);
                setTournaments(tourneyData);
                setProfile(profileData);
                setStats(statsData);
                setRecentMatches(matchesData);
            } catch (err) {
                console.error("Failed to load dashboard data", err);
                setError('Failed to connect to the database. The execution environment may be blocking the connection.');
            }
            setLoading(false);
        };
        loadDashboardData();
    }, [session, user]);

    const handleProfileUpdate = (updatedProfile: PlayerProfile) => {
        setProfile(updatedProfile);
        alert('✅ Profile updated successfully!');
        setActiveView('dashboard'); // Switch back to the dashboard view
    };
    
    const getPlayerInitials = (name?: string) => {
        if (!name) return 'P';
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }
    
    const timeSince = (date: string) => {
        const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        return Math.floor(seconds) + " seconds ago";
    }
    
    if (!session || !user) {
        // Render a loading state or null while redirecting
        return <div className="w-screen h-screen flex items-center justify-center bg-bg1">Redirecting...</div>;
    }

    return (
        <div className="flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="text-center mb-8">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 mx-auto mb-3 flex items-center justify-center text-4xl font-bold shadow-neon">
                        {getPlayerInitials(profile?.username)}
                    </div>
                    <h3 className="title text-lg m-0">{profile?.username || user.email}</h3>
                    <p className="mt-1 text-sm text-amber-400 font-semibold">
                        Wallet: ₹{profile?.wallet_balance?.toLocaleString('en-IN') || '0.00'}
                    </p>
                </div>
                <nav>
                    <a href="#/dashboard" onClick={() => setActiveView('dashboard')} className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}>Dashboard</a>
                    <a href="#/tournaments" onClick={(e) => e.preventDefault()} className="nav-item">Tournaments</a>
                    <a href="#/matches" onClick={(e) => e.preventDefault()} className="nav-item">My Matches</a>
                    <a href="#/leaderboard" onClick={(e) => e.preventDefault()} className="nav-item">Leaderboard</a>
                    <a href="#/settings" onClick={() => setActiveView('settings')} className={`nav-item ${activeView === 'settings' ? 'active' : ''}`}>Settings</a>
                    <a href="#" onClick={() => import('../data/supabase/auth').then(auth => auth.handleSignOut())} className="nav-item text-red-500 mt-4">Logout</a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                 {loading ? (
                    <div className="text-center p-8 glass rounded-2xl">Loading dashboard...</div>
                ) : error ? (
                    <div className="neon-border p-7 mb-10 bg-red-900/50 border-red-500/50 text-center">
                        <h2 className="title text-2xl text-red-300">Connection Error</h2>
                        <p className="subtitle mt-2 text-red-200">{error}</p>
                    </div>
                ) : activeView === 'dashboard' ? (
                    <>
                        <header className="mb-10">
                            <h1 className="title text-4xl m-0 mb-2 glow-text">
                                Player Dashboard
                            </h1>
                            <p className="subtitle m-0">Welcome back, {profile?.username || user.email}! Ready to compete?</p>
                        </header>
                        <section className="stat-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                            <div className="stat-card">
                                <p className="m-0 text-sm text-indigo-200/60">Total Matches</p>
                                <p className="title mt-2 text-4xl">{stats?.total_matches ?? '-'}</p>
                            </div>
                            <div className="stat-card">
                                <p className="m-0 text-sm text-indigo-200/60">Wins</p>
                                <p className="title mt-2 text-4xl text-emerald-400">{stats?.wins ?? '-'}</p>
                            </div>
                            <div className="stat-card">
                                <p className="m-0 text-sm text-indigo-200/60">Total Earnings</p>
                                <p className="title mt-2 text-4xl text-amber-400">
                                    ₹{stats?.total_earnings?.toLocaleString('en-IN') ?? '0'}
                                </p>
                            </div>
                            <div className="stat-card">
                                <p className="m-0 text-sm text-indigo-200/60">Current Rank</p>
                                <p className="title mt-2 text-4xl text-violet-400">
                                    #{stats?.current_rank ?? '-'}
                                </p>
                            </div>
                        </section>

                        <section className="neon-border p-7 mb-10">
                            <h2 className="title text-2xl m-0 mb-6">Active Tournaments</h2>
                            <div className="overflow-x-auto">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Tournament</th>
                                            <th>Game</th>
                                            <th>Entry Fee</th>
                                            <th>Prize Pool</th>
                                            <th>Players</th>
                                            <th className="text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {tournaments.length === 0 ? (
                                            <tr><td colSpan={6} className="text-center py-8 text-gray-400">No active tournaments found.</td></tr>
                                        ) : (
                                            tournaments.map(t => (
                                                <tr key={t.id}>
                                                    <td className="font-semibold">{t.name}</td>
                                                    <td>{t.game}</td>
                                                    <td className="text-amber-400">₹{t.entry_fee || 0}</td>
                                                    <td className="text-emerald-400">₹{t.prize_pool.toLocaleString('en-IN')}</td>
                                                    <td>{t.players_count || 0}/{t.max_players || 'N/A'}</td>
                                                    <td className="text-center">
                                                        <button className="btn-gradient px-4 py-2 rounded-lg" onClick={() => handleJoinTournament(t.id, user.id)}>Join Now</button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section>
                            <h2 className="title text-2xl m-0 mb-5">Recent Matches</h2>
                            <div className="flex flex-col gap-4">
                               {recentMatches.length === 0 ? (
                                    <div className="glass p-8 text-center text-gray-400">No recent matches found.</div>
                                ) : (
                                    recentMatches.map(match => (
                                        <div key={match.id} className="glass match-card">
                                            <div>
                                                <p className="m-0 font-semibold text-base">{match.tournament_name}</p>
                                                <p className="m-0 mt-1 text-sm text-indigo-200/70">Game: {match.game}</p>
                                            </div>
                                            <div className="text-center">
                                                <span className={`badge ${match.result === 'win' ? 'badge-win' : 'badge-loss'}`}>
                                                    {match.result.toUpperCase()}
                                                </span>
                                                <p className="m-0 mt-2 text-xs text-indigo-200/60">{timeSince(match.created_at)}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className={`m-0 font-bold text-lg ${match.prize_won > 0 ? 'text-amber-400' : 'text-white/40'}`}>
                                                    ₹{match.prize_won.toLocaleString('en-IN')}
                                                </p>
                                                <p className="m-0 mt-1 text-xs text-indigo-200/60">Prize Won</p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </section>
                    </>
                ) : (
                   <ProfileSettings 
                        currentProfile={profile} 
                        onProfileUpdate={handleProfileUpdate}
                   />
                )}
            </main>
        </div>
    );
};

export default Dashboard;
