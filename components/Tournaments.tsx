import React, { useEffect, useState } from 'react';
import TournamentCard from './cards/tournament-card';
import { fetchTournaments, Tournament } from '../data/supabase/api';

const Tournaments = () => {
    const [tournaments, setTournaments] = useState<Tournament[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadTournaments = async () => {
            try {
                setLoading(true);
                const data = await fetchTournaments();
                setTournaments(data);
                setError(null);
            } catch (err) {
                setError('Failed to load tournaments. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadTournaments();
    }, []);

    return (
        <section id="tournaments" className="relative py-16">
            <div className="max-w-site mx-auto">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="title text-3xl sm:text-4xl font-bold">Trending Tournaments</h2>
                        <p className="subtitle mt-2">Join a live or upcoming event. All skill-based and fair.</p>
                    </div>
                    <a href="#" className="text-sm text-violet-300 hover:text-violet-200 transition" aria-label="Browse all tournaments">Browse All</a>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {loading && <div className="col-span-full text-center p-8 glass rounded-2xl">Loading tournaments...</div>}
                    {error && <div className="col-span-full text-center p-8 glass rounded-2xl text-red-400">{error}</div>}
                    {!loading && !error && tournaments.map((tournament) => (
                        <TournamentCard key={tournament.id} tournament={tournament} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Tournaments;
