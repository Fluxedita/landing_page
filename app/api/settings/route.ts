import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/supabase';

export async function GET() {
  try {
    // Check if Supabase is configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
      console.log('Supabase environment variables not configured:', {
        url: !!supabaseUrl,
        serviceKey: !!supabaseServiceKey,
      });

      return NextResponse.json({
        settings: {}, // Return empty settings when Supabase is not configured
        message: 'Supabase not configured'
      });
    }

    // Create Supabase client
    const supabase = createClient<Database>(supabaseUrl, supabaseServiceKey);
    // Get settings from app_settings table
    const { data: settings, error } = await supabase
      .from('app_settings')
      .select('key, value');

    if (error) {
      console.error('Error fetching settings:', error);
      return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
    }

    // Convert array of key-value pairs to object
    if (Array.isArray(settings)) {
      const settingsObject = settings.reduce((acc, { key, value }) => {
        acc[key] = value;
        return acc;
      }, {} as Record<string, any>);
      return NextResponse.json({ settings: settingsObject });
    } else {
      return NextResponse.json({ error: 'Unexpected format for settings' }, { status: 500 });
    }
  } catch (error) {
    console.error('Unexpected error in /api/settings:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 