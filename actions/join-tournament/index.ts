
import { registerForTournament } from '../../data/supabase/api';

export const handleJoinTournament = async (tournamentId: number, userId: string) => {
  if (!userId) {
    alert('You must be logged in to join a tournament.');
    return;
  }
  
  try {
    const { error } = await registerForTournament(tournamentId, userId);
    
    if (error) {
        // Supabase code for unique violation (Postgres error code)
        if (error.code === '23505') { 
            alert('ℹ️ You have already joined this tournament.');
        } else {
            // Throw a new error for other kinds of failures
            throw new Error(error.message || 'An unknown error occurred.');
        }
    } else {
        alert('✅ Joined successfully!');
    }
  } catch (err) {
    console.error(err);
    alert('❌ Something went wrong, try again later.');
  }
};
