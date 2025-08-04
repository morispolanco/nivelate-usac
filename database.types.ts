
// This file defines the TypeScript types for your Supabase database schema.
// It is specifically tailored for the 'progress' table used in this application.
// Providing these types to the Supabase client enables type safety and autocompletion
// for your database queries.

export interface Database {
  public: {
    Tables: {
      progress: {
        Row: {
          user_id: string;
          progress_data: object | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          progress_data?: object | null;
          // created_at and updated_at are set by default in the database
        };
        Update: {
          user_id?: string; // PK, not typically updated but used for matching in upsert
          progress_data?: object | null;
          // updated_at is handled automatically by the database
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}