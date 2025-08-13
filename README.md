# 🛡️ LearnToHack - Tu Ruta de Ciberseguridad

Una aplicación web moderna para trackear mi progreso en el aprendizaje de ciberseguridad. Diseñada con una interfaz elegante y funcionalidades avanzadas para gestionar tu plan de estudios de 6 meses.

## ✨ Características

### 🎯 **Gestión de Progreso**
- **Plan de estudios completo** de 6 meses con 20 semanas
- **Tracking individual** por tema y semana
- **Progreso visual** con barras y porcentajes
- **Notas personalizadas** para cada tema
- **Marcado de completado** con persistencia

### 📚 **Recursos Personalizados**
- **Agregar enlaces** útiles por semana
- **Gestión completa** de recursos (agregar, editar, eliminar)
- **Categorización** por tipo de contenido
- **Validación de URLs** automática
- **Sincronización** en tiempo real

### 🔐 **Sistema de Autenticación**
- **Registro e inicio de sesión** personalizado
- **Almacenamiento seguro** en Supabase
- **Sesiones persistentes** con localStorage
- **Protección de rutas** por usuario

### 🎨 **Interfaz Moderna**
- **Diseño responsive** para todos los dispositivos
- **Tema oscuro** con colores azul marino y eléctrico
- **Animaciones suaves** con Framer Motion
- **Iconos intuitivos** con Lucide React
- **Loaders elegantes** para estados de carga

### 📊 **Dashboard Inteligente**
- **Vista general** del progreso completo
- **Estadísticas detalladas** por mes y semana
- **Navegación intuitiva** entre secciones
- **Indicadores visuales** de recursos personalizados

## 🚀 Tecnologías

### **Frontend**
- **Next.js 15** - Framework React con App Router
- **TypeScript** - Tipado estático completo
- **Tailwind CSS** - Framework de estilos utility-first
- **Framer Motion** - Animaciones y transiciones
- **Lucide React** - Iconografía moderna

### **Backend**
- **Supabase** - Backend-as-a-Service
- **PostgreSQL** - Base de datos relacional
- **Row Level Security (RLS)** - Seguridad a nivel de fila
- **Next.js API Routes** - Endpoints personalizados

### **Estado y Datos**
- **React Context API** - Gestión de estado global
- **useReducer** - Lógica de estado compleja
- **useCallback/useMemo** - Optimización de rendimiento
- **Error Boundaries** - Manejo de errores elegante

## 📦 Instalación

### **Prerrequisitos**
- Node.js 18+ 
- npm o yarn
- Cuenta de Supabase

### **1. Clonar el repositorio**
```bash
git clone <repository-url>
cd LearnToHack
```

### **2. Instalar dependencias**
```bash
npm install
```

### **3. Configurar variables de entorno**
Crear archivo `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
```

### **4. Configurar Supabase**
Ejecutar en el SQL Editor de Supabase:

```sql
-- 1. Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Crear tabla de progreso
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  month_id INTEGER NOT NULL,
  week_id INTEGER NOT NULL,
  topic_id INTEGER NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, month_id, week_id, topic_id)
);

-- 3. Crear tabla de recursos personalizados
CREATE TABLE IF NOT EXISTS custom_resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  month_id INTEGER NOT NULL,
  week_id INTEGER NOT NULL,
  title VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Crear índices para rendimiento
CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_week ON user_progress(user_id, month_id, week_id);
CREATE INDEX IF NOT EXISTS idx_custom_resources_user_id ON custom_resources(user_id);
CREATE INDEX IF NOT EXISTS idx_custom_resources_week ON custom_resources(user_id, month_id, week_id);

-- 5. Habilitar RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE custom_resources ENABLE ROW LEVEL SECURITY;

-- 6. Crear políticas RLS (desarrollo)
CREATE POLICY "Users can manage their own data" ON users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Users can manage their own progress" ON user_progress FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Users can manage their own resources" ON custom_resources FOR ALL USING (true) WITH CHECK (true);
```

### **5. Ejecutar el proyecto**
```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
LearnToHack/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   ├── auth/          # Autenticación
│   │   │   ├── progress/      # Gestión de progreso
│   │   │   └── resources/     # Recursos personalizados
│   │   ├── curriculum/        # Página del plan de estudios
│   │   ├── week/              # Páginas dinámicas de semanas
│   │   ├── layout.tsx         # Layout principal
│   │   └── page.tsx           # Página principal
│   ├── components/            # Componentes React
│   │   ├── Dashboard.tsx      # Dashboard principal
│   │   ├── Curriculum.tsx     # Vista del plan de estudios
│   │   ├── WeekDetail.tsx     # Detalle de semana
│   │   ├── ResourceModal.tsx  # Modal de recursos
│   │   ├── ResourceLoader.tsx # Loader de recursos
│   │   ├── LoginModal.tsx     # Modal de autenticación
│   │   ├── Navbar.tsx         # Barra de navegación
│   │   └── ErrorBoundary.tsx  # Manejo de errores
│   ├── contexts/              # Contextos de React
│   │   ├── AuthContext.tsx    # Autenticación
│   │   ├── ProgressContext.tsx # Progreso del usuario
│   │   └── ResourcesContext.tsx # Recursos personalizados
│   ├── data/                  # Datos estáticos
│   │   ├── curriculum.ts      # Plan de estudios
│   │   └── curriculum.types.ts # Tipos del plan
│   └── lib/                   # Utilidades
│       ├── api-client.ts      # Cliente API
│       └── supabase.ts        # Configuración de Supabase
├── public/                    # Archivos estáticos
├── index.css                  # Estilos globales
├── tailwind.config.js         # Configuración de Tailwind
├── next.config.js             # Configuración de Next.js
└── package.json               # Dependencias
```

## 🎯 Plan de Estudios

### **Mes 1: Fundamentos de Ciberseguridad**
- **Semana 1**: Introducción y conceptos básicos
- **Semana 2**: Redes y protocolos
- **Semana 3**: Sistemas operativos
- **Semana 4**: Herramientas básicas

### **Mes 2: Análisis de Vulnerabilidades**
- **Semana 5**: Reconocimiento y OSINT
- **Semana 6**: Escaneo de puertos
- **Semana 7**: Análisis de vulnerabilidades
- **Semana 8**: Explotación básica

### **Mes 3: Pentesting Web**
- **Semana 9**: Fundamentos de aplicaciones web
- **Semana 10**: OWASP Top 10
- **Semana 11**: Herramientas de pentesting web
- **Semana 12**: Reportes y documentación

### **Mes 4: Post-Explotación**
- **Semana 13**: Persistencia y pivoting
- **Semana 14**: Escalación de privilegios
- **Semana 15**: Movimiento lateral
- **Semana 16**: Exfiltración de datos

### **Mes 5: Defensa y Respuesta**
- **Semana 17**: SIEM y monitoreo
- **Semana 18**: Hardening de sistemas
- **Semana 19**: Respuesta a incidentes
- **Semana 20**: Análisis forense

### **Mes 6: Especialización**
- **Semana 21**: CTFs y práctica
- **Semana 22**: Certificaciones
- **Semana 23**: Portafolio y proyectos
- **Semana 24**: Preparación laboral
