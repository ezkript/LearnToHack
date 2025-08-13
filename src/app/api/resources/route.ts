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
    const monthId = searchParams.get('monthId');
    const weekId = searchParams.get('weekId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID requerido' },
        { status: 400 }
      );
    }

    let query = supabase
      .from('custom_resources')
      .select('*')
      .eq('user_id', userId);

    if (monthId) {
      query = query.eq('month_id', monthId);
    }

    if (weekId) {
      query = query.eq('week_id', weekId);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json(
        { error: 'Error al obtener recursos', details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, resources: data || [] });

  } catch (error) {
    console.error('Error en resources API:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId, monthId, weekId, resources } = await request.json();

    if (!userId || monthId === undefined || weekId === undefined || !Array.isArray(resources)) {
      return NextResponse.json(
        { error: 'Datos requeridos faltantes' },
        { status: 400 }
      );
    }

    // Primero eliminar recursos existentes para esta semana
    const { error: deleteError } = await supabase
      .from('custom_resources')
      .delete()
      .eq('user_id', userId)
      .eq('month_id', monthId)
      .eq('week_id', weekId);

    if (deleteError) {
      return NextResponse.json(
        { error: 'Error al eliminar recursos existentes', details: deleteError.message },
        { status: 500 }
      );
    }

    // Luego insertar los nuevos recursos
    if (resources.length > 0) {
      const resourcesData = resources.map(resource => ({
        user_id: userId,
        month_id: monthId,
        week_id: weekId,
        title: resource.title,
        url: resource.url,
        description: resource.description || null
      }));

      const { data, error: insertError } = await supabase
        .from('custom_resources')
        .insert(resourcesData)
        .select();

      if (insertError) {
        return NextResponse.json(
          { error: 'Error al insertar recursos', details: insertError.message },
          { status: 500 }
        );
      }

      return NextResponse.json({ success: true, resources: data });
    } else {
      return NextResponse.json({ success: true, resources: [] });
    }

  } catch (error) {
    console.error('Error en resources API:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
