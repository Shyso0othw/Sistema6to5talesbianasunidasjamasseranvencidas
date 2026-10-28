import { apiFetch } from './http.js'
import { API_BASE } from '../config';

const authHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'Authorization': `Bearer ${token}`,
});

export async function fetchUsuarios(token) {
  const response = await apiFetch(`${API_BASE}/usuarios/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching usuarios');
  return response.json();
}

export async function fetchDashboardStats(token) {
  const response = await apiFetch(`${API_BASE}/dashboard/stats/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching dashboard stats');
  return response.json();
}

export async function fetchComunicados(token) {
  const response = await apiFetch(`${API_BASE}/comunicados/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching comunicados');
  return response.json();
}

export async function fetchDocentes(token) {
  const response = await apiFetch(`${API_BASE}/docentes/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching docentes');
  return response.json();
}

export async function fetchMaterias(token) {
  const response = await apiFetch(`${API_BASE}/materias/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching materias');
  return response.json();
}

export async function fetchPerfil(token) {
  const response = await apiFetch(`${API_BASE}/perfil/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching perfil');
  return response.json();
}

export async function fetchHorarios(token) {
  const response = await apiFetch(`${API_BASE}/horarios/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching horarios');
  return response.json();
}

export async function fetchCursos(token) {
  const response = await apiFetch(`${API_BASE}/cursos/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching cursos');
  return response.json();
}

export async function fetchAlumnos(token) {
  const response = await apiFetch(`${API_BASE}/alumnos/`, {
    headers: authHeaders(token),
  });
  if (!response.ok) throw new Error('Error fetching alumnos');
  return response.json();
}
