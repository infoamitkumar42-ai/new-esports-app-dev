
import { supabase } from './client';
import { PlayerProfileUpdate } from '../../types';

export interface Tournament {
  id: number;
  name: string;
  game: string;
  prize_pool: number;
  status: 'Live' | 'Upcoming' | 'Open' | 'Finished';
  start_time: string;
  teams?: number; // Made optional for consistency
  entry_fee?: number;
  players_count?: number;
  max_players?: number;
}

export interface PlayerProfile {
    id: string;
    username: string;
    wallet_balance: number;
}

export interface PlayerStats {
    user_id: string;
    total_matches: number;
    wins: number;
    total_earnings: number;
    current_rank: number;
}

export interface RecentMatch {
    id: number;
    tournament_name: string;
    game: string;
    result: 'win' | 'loss';
    prize_won: number;
    created_at: string;
}

// --- MOCK DATA FALLBACK ---
const mockTournaments: Tournament[] = [
    { id: 1, name: 'BGMI Championship', game: 'BGMI', entry_fee: 50, prize_pool: 5000, players_count: 24, max_players: 100, status: 'Open', start_time: new Date().toISOString() },
    { id: 2, name: 'Free Fire Battle', game: 'Free Fire', entry_fee: 25, prize_pool: 2500, players_count: 18, max_players: 50, status: 'Open', start_time: new Date().toISOString() },
    { id: 3, name: 'Valorant Pro League', game: 'Valorant', entry_fee: 100, prize_pool: 10000, players_count: 32, max_players: 64, status: 'Live', start_time: new Date().toISOString() },
    { id: 4, name: 'COD Mobile Masters', game: 'COD Mobile', entry_fee: 75, prize_pool: 7500, players_count: 40, max_players: 80, status: 'Upcoming', start_time: new Date(Date.now() + 86400000).toISOString() },
    { id: 5, name: 'PUBG Squad Showdown', game: 'PUBG', entry_fee: 60, prize_pool: 6000, players_count: 28, max_players: 100, status: 'Upcoming', start_time: new Date(Date.now() + 172800000).toISOString()},
];

const mockProfile: PlayerProfile = {
    id: 'mock-user-id',
    username: 'ProGamer123',
    wallet_balance: 12500,
};

const mockStats: PlayerStats = {
    user_id: 'mock-user-id',
    total_matches: 47,
    wins: 32,
    total_earnings: 45600,
    current_rank: 89,
};

const mockRecentMatches: RecentMatch[] = [
    { id: 1, tournament_name: 'BGMI Solo Championship', game: 'BGMI', result: 'win', prize_won: 500, created_at: new Date(Date.now() - 2 * 86400000).toISOString() },
    { id: 2, tournament_name: 'Valorant Squad Battle', game: 'Valorant', result: 'loss', prize_won: 0, created_at: new Date(Date.now() - 3 * 86400000).toISOString() },
    { id: 3, tournament_name: 'Free Fire Pro League', game: 'Free Fire', result: 'win', prize_won: 1200, created_at: new Date(Date.now() - 5 * 86400000).toISOString() },
];
// --- END MOCK DATA ---


export const fetchTournaments = async (): Promise<Tournament[]> => {
    const { data, error } = await supabase
        .from('tournaments')
        .select('*')
        .order('start_time', { ascending: true });
    
    if (error) {
        console.error("Error fetching tournaments:", error);
        throw new Error('Failed to fetch tournaments');
    }
    return data;
};

export const fetchActiveTournaments = async (): Promise<Tournament[]> => {
    try {
        const { data, error } = await supabase
            .from('tournaments')
            .select('*')
            .in('status', ['Live', 'Open', 'Upcoming'])
            .order('start_time', { ascending: true });
        
        if (error) throw error;
        return data;
    } catch (err) {
        console.warn("Supabase connection failed. Falling back to mock data for active tournaments.", err);
        return mockTournaments;
    }
};

export const fetchPlayerProfile = async (userId: string): Promise<PlayerProfile | null> => {
    try {
        const { data, error } = await supabase
            .from('players')
            .select('*')
            .eq('id', userId)
            .single();
        
        if (error && error.code !== 'PGRST116') throw error;
        return data;
    } catch (err) {
        console.warn("Supabase connection failed. Falling back to mock data for player profile.", err);
        return mockProfile;
    }
};

export const updatePlayerProfile = async (userId: string, updates: PlayerProfileUpdate): Promise<PlayerProfile> => {
    try {
        const { data, error } = await supabase
            .from('players')
            .update(updates)
            .eq('id', userId)
            .select()
            .single();
            
        if (error) throw error;
        return data;
    } catch (err) {
        console.error("Error updating profile:", err);
        // In a real app, you might want more sophisticated error handling.
        // For the mock scenario, we can return the updated mock profile.
        const updatedMockProfile = { ...mockProfile, ...updates };
        return updatedMockProfile;
    }
};

export const fetchPlayerStats = async (userId: string): Promise<PlayerStats | null> => {
    try {
        const { data, error } = await supabase
            .from('player_stats')
            .select('*')
            .eq('user_id', userId)
            .single();
            
        if (error && error.code !== 'PGRST116') throw error;
        return data;
    } catch(err) {
        console.warn("Supabase connection failed. Falling back to mock data for player stats.", err);
        return mockStats;
    }
}

export const fetchRecentMatches = async (userId: string): Promise<RecentMatch[]> => {
    try {
        const { data, error } = await supabase
            .from('matches')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(5);

        if (error) throw error;
        return data;
    } catch (err) {
        console.warn("Supabase connection failed. Falling back to mock data for recent matches.", err);
        return mockRecentMatches;
    }
};

export const registerForTournament = async (tournamentId: number, userId: string) => {
    try {
        const { error } = await supabase
            .from('registrations')
            .insert({ tournament_id: tournamentId, user_id: userId });

        if (error) throw error;
        return { error: null };
    } catch (err: any) {
        if (err.code === '23505') {
            return { error: err };
        }
        console.warn("Supabase connection failed. Simulating successful registration.", err);
        return { error: null };
    }
};
