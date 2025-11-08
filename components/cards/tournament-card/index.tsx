import React from 'react';
import { Tournament } from '../../../data/supabase/api';
import { handleJoinTournament } from '../../../actions/join-tournament';
import { LinesIcon, ShieldIcon, BarChartIcon } from '../../Icons';
import { useAuth } from '../../../context/AuthContext';

interface TournamentCardProps {
    tournament: Tournament;
}

// Helper to select an icon based on the game name
const getGameIcon = (game: string) => {
    if (game.toLowerCase().includes('valorant')) return <ShieldIcon />;
    if (game.toLowerCase().includes('fortnite')) return <BarChartIcon />;
    return <LinesIcon />;
}

const TournamentCard: React.FC<TournamentCardProps> = ({ tournament }) => {
    const { user } = useAuth();
    const { id, name, game, prize_pool, status, teams, start_time } = tournament;

    const actionText = status === 'Upcoming' ? 'Notify' : 'Join';
    const actionType = status === 'Upcoming' ? 'outline' : 'gradient';

    const formattedStartTime = new Date(start_time).toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: 'numeric',
        minute: '2-digit',
    });

    return (
        <div className="neon-border rounded-2xl p-5 flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/30 to-pink-500/30 flex items-center justify-center" aria-hidden="true">
                            {getGameIcon(game)}
                        </div>
                        <div>
                            <h3 className="font-semibold">{name}</h3>
                            <p className="text-xs text-white/60">{game}</p>
                        </div>
                    </div>
                    <span className="tag text-xs px-2 py-1 rounded-full">{status}</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                    <div className="text-white/80">Prize: ₹{prize_pool.toLocaleString('en-IN')}</div>
                    <div className="text-white/60">Teams: {teams}</div>
                </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
                <div className="text-xs text-white/60">Starts: {formattedStartTime}</div>
                {/* Fix: The handleJoinTournament function requires a tournamentId and a userId.
                    We get the user from the AuthContext. If no user is logged in, we
                    redirect to the authentication page. */}
                <button 
                    onClick={() => {
                        if (user) {
                            handleJoinTournament(id, user.id);
                        } else {
                            window.location.hash = '#/auth';
                        }
                    }}
                    className={`${actionType === 'gradient' ? 'btn-gradient' : 'btn-outline'} px-3 py-2 rounded-lg text-sm btn-focus`} 
                    aria-label={`${actionText} ${name}`}
                >
                    {actionText}
                </button>
            </div>
        </div>
    );
};

export default TournamentCard;
