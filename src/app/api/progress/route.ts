import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID requerido' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      return NextResponse.json(
        { error: 'Error al obtener progreso', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, progress: data || [] });

  } catch (error) {
    console.error('Error en progress API:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, monthId, weekId, topicId, completed, notes } = await request.json();

    if (!userId || monthId === undefined || weekId === undefined || topicId === undefined) {
      return NextResponse.json(
        { error: 'Datos requeridos faltantes' },
        { status: 400 }
      );
    }

    // Usar upsert con onConflict para manejar duplicados correctamente
    const { data, error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: userId,
        month_id: monthId,
        week_id: weekId,
        topic_id: topicId,
        completed: completed || false,
        notes: notes || null,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id,month_id,week_id,topic_id',
        ignoreDuplicates: false
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: 'Error al guardar progreso', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, progress: data });

  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
