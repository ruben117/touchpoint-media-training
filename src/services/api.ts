export interface Session {
  _id: string;
  id: string;
  Nombre: string;
  Apellido: string;
  Email: string;
  Empresa: string;
  Website: string;
  "Descripción del Negocio": string;
  "Nivel de Responsabilidad": string;
  "Fecha de Envío": string;
  Categoría?: string;
  "Pregunta 1"?: string;
  "Pregunta 2"?: string;
  "Pregunta 3"?: string;
  "Tiempo 1 (segundos)"?: number;
  "Tiempo 2 (segundos)"?: number;
  "Tiempo 3 (segundos)"?: number;
  "Tiempo Total (segundos)"?: number;
  videoId?: string;
}

const BASE_URL = 'https://n8n-n8n.n4k6yy.easypanel.host/webhook';

export const api = {
  getSessions: async (): Promise<Session[]> => {
    const response = await fetch(`${BASE_URL}/smt-sesions?t=all`);
    if (!response.ok) throw new Error('Failed to fetch sessions');
    return response.json();
  },

  getSessionDetail: async (id: string): Promise<Session> => {
    const response = await fetch(`${BASE_URL}/smt-sesions?t=session&id=${id}`);
    if (!response.ok) throw new Error('Failed to fetch session detail');
    const data = await response.json();
    if (Array.isArray(data)) {
      if (data.length === 0) throw new Error('Session not found');
      return data[0];
    }
    return data;
  },

  getSignedUrl: async (recordId: string): Promise<{ url: string }> => {
    const response = await fetch(`/api/proxy/get-signed-url`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ recordId })
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(errorData.error || 'Failed to fetch signed URL via proxy');
    }
    return response.json();
  }
};
