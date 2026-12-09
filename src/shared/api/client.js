import { getToken, clearToken } from "../auth/authStorage";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";
export const EVENTO_SESSAO_EXPIRADA = "auth:sessao-expirada";

class ApiError extends Error {
  constructor(message, camposInvalidos = null, status = null) {
    super(message);
    this.name = "ApiError";
    this.camposInvalidos = camposInvalidos;
    this.status = status;
  }
}

export async function apiClient(endpoint, options = {}) {
  const token = getToken();
  const headers = { "Content-Type": "application/json", ...options.headers };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });
  if (response.status === 401) {
    clearToken();
    window.dispatchEvent(new Event(EVENTO_SESSAO_EXPIRADA));
    throw new ApiError("Sessão expirada. Faça login novamente.", null, 401);
  }
  if (!response.ok) {
    let mensagem = `Erro ${response.status}: ${response.statusText}`;
    let camposInvalidos = null;
    try {
      const corpo = await response.json();
      if (corpo && typeof corpo.mensagem === "string") {
        mensagem = corpo.mensagem;
      } else if (corpo && typeof corpo === "object") {
        camposInvalidos = corpo;
        mensagem = "Existem campos inválidos no formulário.";
      }
    } catch {
      // corpo não era JSON válido, mantém a mensagem padrão
    }
    throw new ApiError(mensagem, camposInvalidos, response.status);
  }
  if (response.status === 204) return null;
  return response.json();
}
