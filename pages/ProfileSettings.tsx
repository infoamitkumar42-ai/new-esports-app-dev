
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { PlayerProfile, updatePlayerProfile } from '../data/supabase/api';
import { PlayerProfileUpdate } from '../types';

interface ProfileSettingsProps {
    currentProfile: PlayerProfile | null;
    onProfileUpdate: (updatedProfile: PlayerProfile) => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ currentProfile, onProfileUpdate }) => {
    const { user } = useAuth();
    const [username, setUsername] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (currentProfile) {
            setUsername(currentProfile.username);
        }
    }, [currentProfile]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !currentProfile || username === currentProfile.username) {
            return; // No user or no changes
        }

        setLoading(true);
        setError(null);

        try {
            const updates: PlayerProfileUpdate = { username };
            const updatedProfile = await updatePlayerProfile(user.id, updates);
            onProfileUpdate(updatedProfile);
        } catch (err: any) {
            setError(err.message || 'Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <header className="mb-10">
                <h1 className="title text-4xl m-0 mb-2 glow-text">
                    Profile Settings
                </h1>
                <p className="subtitle m-0">Manage your account details.</p>
            </header>

            <section className="neon-border p-7">
                <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-indigo-200/80 mb-2">
                            Email address
                        </label>
                        <input
                            id="email"
                            type="email"
                            disabled
                            value={user?.email || ''}
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none opacity-60 cursor-not-allowed"
                        />
                         <p className="text-xs text-indigo-200/50 mt-2">Your email address cannot be changed.</p>
                    </div>

                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-indigo-200/80 mb-2">
                            Username
                        </label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-violet-500 focus:outline-none"
                            required
                        />
                    </div>
                    
                    {error && <p className="text-sm text-red-400 text-center">{error}</p>}

                    <div>
                        <button
                            type="submit"
                            disabled={loading || !username || username === currentProfile?.username}
                            className="btn-gradient py-2.5 px-6 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default ProfileSettings;
