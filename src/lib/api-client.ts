// Cliente API para manejar todas las llamadas a los endpoints

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  details?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = '/api';
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data.error || 'Error en la solicitud',
          details: data.details,
        };
      }

      return {
        success: true,
        data: data,
      };
    } catch (error) {
      return {
        success: false,
        error: 'Error de conexión',
      };
    }
  }

  // Autenticación
  async signIn(username: string, password: string): Promise<ApiResponse> {
    return this.request('/auth', {
      method: 'POST',
      body: JSON.stringify({
        action: 'signin',
        username,
        password,
      }),
    });
  }

  async signUp(username: string, email: string, password: string): Promise<ApiResponse> {
    return this.request('/auth', {
      method: 'POST',
      body: JSON.stringify({
        action: 'signup',
        username,
        email,
        password,
      }),
    });
  }

  // Progreso
  async getProgress(userId: string): Promise<ApiResponse> {
    return this.request(`/progress?userId=${userId}`);
  }

  async updateProgress(
    userId: string,
    monthId: number,
    weekId: number,
    topicId: number,
    completed: boolean,
    notes?: string
  ): Promise<ApiResponse> {
    return this.request('/progress', {
      method: 'POST',
      body: JSON.stringify({
        userId,
        monthId,
        weekId,
        topicId,
        completed,
        notes,
      }),
    });
  }

  // Recursos
  async getResources(
    userId: string,
    monthId?: number,
    weekId?: number
  ): Promise<ApiResponse> {
    const params = new URLSearchParams({ userId });
    if (monthId !== undefined) params.append('monthId', monthId.toString());
    if (weekId !== undefined) params.append('weekId', weekId.toString());

    return this.request(`/resources?${params.toString()}`);
  }

  async syncResources(
    userId: string,
    monthId: number,
    weekId: number,
    resources: any[]
  ): Promise<ApiResponse> {
    return this.request('/resources', {
      method: 'POST',
      body: JSON.stringify({
        userId,
        monthId,
        weekId,
        resources,
      }),
    });
  }
}

export const apiClient = new ApiClient();
