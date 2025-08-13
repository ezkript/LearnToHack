import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const { action, username, email, password } = await request.json();

    if (action === 'signup') {
      // Registrar nuevo usuario
      const { data, error } = await supabase
        .from('users')
        .insert([
          {
            username,
            email,
            password: password // En producción, esto debería estar hasheado
          }
        ])
        .select()
        .single();

      if (error) {
        return NextResponse.json(
          { error: 'Error al registrar usuario', details: error.message },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        user: {
          id: data.id,
          username: data.username,
          email: data.email,
          createdAt: data.created_at
        }
      });

    } else if (action === 'signin') {
      // Iniciar sesión
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('username', username)
        .eq('password', password) // En producción, verificar hash
        .single();

      if (error || !data) {
        return NextResponse.json(
          { error: 'Credenciales inválidas' },
          { status: 401 }
        );
      }

      return NextResponse.json({
        success: true,
        user: {
          id: data.id,
          username: data.username,
          email: data.email,
          createdAt: data.created_at
        }
      });

    } else {
      return NextResponse.json(
        { error: 'Acción no válida' },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Error en auth API:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
