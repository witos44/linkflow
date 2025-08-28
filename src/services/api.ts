// src/services/api.ts
const API_BASE = '/api';  // pakai proxy Vite, otomatis diteruskan ke backend

export const login = async (email: string) => {
  const response = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  
  if (!response.ok) throw new Error('Login failed');
  return response.json();
};

export const generateLink = async (url: string, token: string) => {
  const response = await fetch(`${API_BASE}/generate`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify({ original_url: url })
  });
  
  if (!response.ok) throw new Error('Failed to generate link');
  return response.json();
};

export const getUserLinks = async (token: string) => {
  const response = await fetch(`${API_BASE}/links`, {
    headers: { 'Authorization': token }
  });
  
  if (!response.ok) throw new Error('Failed to load links');
  return response.json();
};

export const getRecommendations = async (query: string, token: string) => {
  const response = await fetch(`${API_BASE}/qwen`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify({ query })
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API error');
  }
  return response.json();
};
