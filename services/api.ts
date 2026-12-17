const API_URL = "https://scoutmeweb.online/api";

export interface Perfil {
  perfil_id: number;
  usuario_id: number;
  nombre_completo: string;
  rol: string;
  edad: number;
  posicion: string;
  club: string;
  pie_habil: string;
  biografia: string;
  estado_fisico: string;
  goles: string | number | null;
  asistencias: string | number | null;
  minutos: string | number | null;
}

export async function obtenerPerfiles(): Promise<Perfil[]> {
  const response = await fetch(`${API_URL}/perfiles`);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  return response.json();
}
