import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos para las tablas de Supabase
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string | null;
          created_at?: string;
        };
      };
      user_progress: {
        Row: {
          id: string;
          user_id: string;
          month_id: number;
          week_id: number;
          topic_id: number;
          completed: boolean;
          notes: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          month_id: number;
          week_id: number;
          topic_id: number;
          completed?: boolean;
          notes?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          month_id?: number;
          week_id?: number;
          topic_id?: number;
          completed?: boolean;
          notes?: string | null;
          updated_at?: string;
        };
      };
      custom_resources: {
        Row: {
          id: string;
          user_id: string;
          month_id: number;
          week_id: number;
          title: string;
          url: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          month_id: number;
          week_id: number;
          title: string;
          url: string;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          month_id?: number;
          week_id?: number;
          title?: string;
          url?: string;
          description?: string | null;
          created_at?: string;
        };
      };
    };
  };
}
