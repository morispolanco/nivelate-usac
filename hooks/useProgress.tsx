import { useState, useEffect, useCallback } from 'react';
import { getSupabaseClient } from '../services/supabaseClient';
import { UserProgress } from '../types';
import { useAuth } from './useAuth';

export const useProgress = () => {
    const { user } = useAuth();
    const [progress, setProgress] = useState<UserProgress>({});
    const [loading, setLoading] = useState(true);

    const fetchProgress = useCallback(async () => {
        if (!user) {
            setLoading(false);
            setProgress({});
            return;
        }
        setLoading(true);
        try {
            const supabase = getSupabaseClient();
            const { data, error } = await supabase
                .from('progress')
                .select('progress_data')
                .eq('user_id', user.id)
                .single();
            
            // error.code 'PGRST116' means no row was found, which is not a "real" error.
            // It just means the user has no progress record yet.
            if (error && error.code !== 'PGRST116') {
                throw error;
            }

            if (data && data.progress_data) {
                setProgress(data.progress_data as UserProgress);
            } else {
                setProgress({}); // No progress found, initialize as empty object
            }
        } catch (error) {
            console.error('Error fetching progress:', error);
            setProgress({}); // Set to empty on error
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchProgress();
    }, [fetchProgress]);

    const updateUnitProgress = async (unitId: string, score: number) => {
        if (!user) return;
        
        const updatedProgressData: UserProgress = {
            ...progress,
            [unitId]: { completed: true, quizScore: score },
        };
        
        // Optimistically update local state for a better UX
        setProgress(updatedProgressData);

        try {
            const supabase = getSupabaseClient();
            const { error } = await supabase.from('progress').upsert({
                user_id: user.id,
                progress_data: updatedProgressData,
            });

            if (error) throw error;

        } catch (error) {
            console.error('Error updating progress:', error);
            // Revert state on error by re-fetching from the database
            fetchProgress(); 
        }
    };
    
    return { progress, loading, updateUnitProgress };
};