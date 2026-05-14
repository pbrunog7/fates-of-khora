"""
utils.py - Funções auxiliares reutilizáveis
Validações, helpers de resposta, etc.
"""

from flask import jsonify


# ========================================
# VALIDAÇÕES
# ========================================

def validate_credentials(username, password, check_length=False):
    """
    Valida credenciais de usuário
    
    Args:
        username: Nome de usuário
        password: Senha
        check_length: Se True, valida tamanho mínimo
    
    Returns:
        tuple: (error_message, status_code) ou (None, None) se válido
    """
    # Verifica se campos estão presentes
    if not username or not password:
        return 'Username e password são obrigatórios', 400
    
    # Valida tamanho (apenas se solicitado)
    if check_length:
        if len(username) < 3:
            return 'Username deve ter pelo menos 3 caracteres', 400
        
        if len(password) < 4:
            return 'Password deve ter pelo menos 4 caracteres', 400
    
    # Tudo ok!
    return None, None


def validate_required_fields(data, required_fields):
    """
    Valida se todos os campos obrigatórios estão presentes
    
    Args:
        data: Dicionário com os dados
        required_fields: Lista de campos obrigatórios
    
    Returns:
        tuple: (error_message, status_code) ou (None, None) se válido
    """
    for field in required_fields:
        if field not in data:
            return f'Campo obrigatório: {field}', 400
    
    return None, None


# ========================================
# VALIDAÇÕES ESPECÍFICAS (para rotas/auth.py)
# ========================================

def validate_username(username):
    """
    Valida apenas o username
    
    Args:
        username: Nome de usuário
    
    Returns:
        tuple: (is_valid: bool, error_message: str ou None)
    """
    if not username or not username.strip():
        return False, 'Username é obrigatório'
    
    if len(username) < 3:
        return False, 'Username deve ter pelo menos 3 caracteres'
    
    if len(username) > 20:
        return False, 'Username deve ter no máximo 20 caracteres'
    
    return True, None


def validate_password(password):
    """
    Valida apenas a senha
    
    Args:
        password: Senha
    
    Returns:
        tuple: (is_valid: bool, error_message: str ou None)
    """
    if not password:
        return False, 'Password é obrigatório'
    
    if len(password) < 4:
        return False, 'Password deve ter pelo menos 4 caracteres'
    
    if len(password) > 100:
        return False, 'Password deve ter no máximo 100 caracteres'
    
    return True, None


# ========================================
# HELPERS DE RESPOSTA
# ========================================

def success_response(message, data=None, status_code=200):
    """
    Cria resposta JSON de sucesso padronizada
    
    Args:
        message: Mensagem de sucesso
        data: Dados adicionais (opcional)
        status_code: Código HTTP (padrão: 200)
    
    Returns:
        tuple: (response_json, status_code)
    """
    response = {'message': message}
    
    if data:
        response.update(data)
    
    return jsonify(response), status_code


def error_response(message, status_code=400):
    """
    Cria resposta JSON de erro padronizada
    
    Args:
        message: Mensagem de erro
        status_code: Código HTTP (padrão: 400)
    
    Returns:
        tuple: (response_json, status_code)
    """
    return jsonify({'error': message}), status_code


# ========================================
# HELPERS DE PERSONAGEM
# ========================================

def prepare_character_data(data, user_id):
    """
    Prepara dicionário de dados do personagem para criação
    
    Args:
        data: Dicionário com dados do frontend
        user_id: ID do usuário dono do personagem
    
    Returns:
        dict: Dados formatados para o modelo Character
    """
    return {
        'user_id': user_id,
        'name': data['name'],
        'char_class': data['class'],  # Converte 'class' -> 'char_class'
        'province': data['province'],
        'element': data['element'],
        'charm': data['charm'],
        'item': data['item'],
        'strength': data['strength'],
        'defense': data['defense'],
        'intelligence': data['intelligence'],
        'spirit': data['spirit'],
        'agility': data['agility']
    }


# ========================================
# CONSTANTES
# ========================================

# Campos obrigatórios para criar personagem
CHARACTER_REQUIRED_FIELDS = [
    'name', 'class', 'province', 'element', 'charm', 'item',
    'strength', 'defense', 'intelligence', 'spirit', 'agility'
]

# Limite de personagens por usuário
MAX_CHARACTERS_PER_USER = 3