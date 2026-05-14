"""
test_api.py - Script para testar a API
"""

import requests

BASE_URL = "http://localhost:5000/api"

# Cria uma SESSÃO para manter cookies entre requisições
session = requests.Session()

# Teste 1: Criar usuário
print("Testando registro...")
response = session.post(f"{BASE_URL}/auth/register", json={
    "username": "paulo2",  # Username diferente (paulo já existe)
    "password": "1234"
})
print(f"Status: {response.status_code}")
print(f"Resposta: {response.json()}")
print()

# Teste 2: Fazer login
print("Testando login...")
response = session.post(f"{BASE_URL}/auth/login", json={
    "username": "paulo2",
    "password": "1234"
})
print(f"Status: {response.status_code}")
print(f"Resposta: {response.json()}")
print()

# Teste 3: Verificar sessão
print("Verificando sessão...")
response = session.get(f"{BASE_URL}/auth/check")
print(f"Status: {response.status_code}")
print(f"Resposta: {response.json()}")
print()

# Teste 4: Criar personagem
print("Criando personagem...")
response = session.post(f"{BASE_URL}/characters/", json={
    "name": "Aragorn",
    "class": "Guerreiro",
    "province": "Norte",
    "element": "Fogo",
    "charm": "Espada Ancestral",
    "item": "Mapa do Tesouro",
    "strength": 15,
    "defense": 12,
    "intelligence": 8,
    "spirit": 10,
    "agility": 11
})
print(f"Status: {response.status_code}")
print(f"Resposta: {response.json()}")
print()

# Teste 5: Listar personagens
print("Listando personagens...")
response = session.get(f"{BASE_URL}/characters/")
print(f"Status: {response.status_code}")
print(f"Resposta: {response.json()}")