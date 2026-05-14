/**
 * api.js - Configuração centralizada da API
 * Evita repetir axios.defaults e API_URL em vários arquivos
 */

import axios from 'axios';

// Configuração global do axios
axios.defaults.withCredentials = true;

// URL base da API
export const API_URL = 'http://localhost:5000/api';

// Instância configurada do axios
export const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// Funções auxiliares para as rotas mais comuns
export const authAPI = {
    register: (username, password) => 
        api.post('/auth/register', { username, password }),
    
    login: (username, password) => 
        api.post('/auth/login', { username, password }),
    
    logout: () => 
        api.post('/auth/logout'),
    
    check: () => 
        api.get('/auth/check'),
    
    // Alterar senha
    changePassword: (currentPassword, newPassword) => 
        api.post('/auth/change-password', { currentPassword, newPassword })
};

export const characterAPI = {
    getAll: () => 
        api.get('/characters/'),
    
    getById: (id) => 
        api.get(`/characters/${id}`),
    
    create: (characterData) => 
        api.post('/characters/', characterData),
    
    delete: (id) => 
        api.delete(`/characters/${id}`)
};