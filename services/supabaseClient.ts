import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Database } from '../database.types';

let supabaseInstance: SupabaseClient<Database> | null = null;

const createMockClient = (): SupabaseClient<Database> => {
    const errorMessage = "Supabase URL and Anon Key are required. Please create and configure your env.js file with your Supabase credentials.";
    console.error(errorMessage);
    // Use a non-blocking alert to avoid disrupting tests/automated environments
    setTimeout(() => alert(errorMessage), 100);
    
    const handler = {
        get: function(target: any, prop: any) {
             if (prop === 'auth') {
                return {
                    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
                    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
                    signInWithPassword: () => Promise.resolve({ data: { user: null, session: null }, error: { message: 'Supabase not configured.'} }),
                    signUp: () => Promise.resolve({ data: { user: null, session: null }, error: { message: 'Supabase not configured.'} }),
                    signOut: () => Promise.resolve({ error: null }),
                };
            }
            if (prop === 'from') {
                const queryBuilder = {
                    select: function() { return this; },
                    eq: function() { return this; },
                    single: function() {
                        return Promise.resolve({ data: null, error: { message: 'Supabase not configured.', code: 'PGRST116' } });
                    },
                    upsert: function() {
                        return Promise.resolve({ data: null, error: { message: 'Supabase not configured.' } });
                    }
                };
                return () => queryBuilder;
            }
            // Fallback for any other property to avoid crashes, returning a function that returns a rejected promise
            return () => Promise.reject(new Error('Supabase not configured.'));
        }
    };
    // @ts-ignore - The mock client doesn't fully implement SupabaseClient, but it's sufficient for this app's needs.
    return new Proxy({}, handler);
};

const initializeSupabase = (): SupabaseClient<Database> => {
    // This logic is now safe because it's called on-demand.
    const env = (window as any).process?.env || {};
    const supabaseUrl = env.REACT_APP_SUPABASE_URL;
    const supabaseAnonKey = env.REACT_APP_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes("YOUR_")) {
        return createMockClient();
    }
    return createClient<Database>(supabaseUrl, supabaseAnonKey);
};


export const getSupabaseClient = (): SupabaseClient<Database> => {
    if (!supabaseInstance) {
        supabaseInstance = initializeSupabase();
    }
    return supabaseInstance;
};


/*
================================================================================
IMPORTANTE: CONFIGURACIÓN DE LA BASE DE DATOS DE SUPABASE
================================================================================

Para que el seguimiento del progreso funcione, necesita crear una tabla en su
base de datos de Supabase y configurar las políticas de seguridad (RLS).

1. Vaya al "SQL Editor" en su panel de Supabase.
2. Ejecute el siguiente script SQL para crear la tabla `progress`:

CREATE TABLE public.progress (
  user_id uuid NOT NULL,
  progress_data jsonb NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT progress_pkey PRIMARY KEY (user_id),
  CONSTRAINT progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

3. Habilite "Row Level Security (RLS)" en la tabla `progress`.
4. Cree políticas para permitir a los usuarios acceder solo a sus propios datos:

-- Política para SELECT (lectura)
CREATE POLICY "Allow individual read access"
ON public.progress
FOR SELECT
USING (auth.uid() = user_id);

-- Política para INSERT (creación)
CREATE POLICY "Allow individual insert access"
ON public.progress
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Política para UPDATE (actualización)
CREATE POLICY "Allow individual update access"
ON public.progress
FOR UPDATE
USING (auth.uid() = user_id);

================================================================================
*/