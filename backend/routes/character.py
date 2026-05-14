"""
routes/character.py - Rotas de personagens
CRUD: Create, Read, Delete
"""

from flask import Blueprint, request, session
from functools import wraps
from models import db, Character
from utils import (
    validate_required_fields,
    prepare_character_data,
    success_response,
    error_response,
    CHARACTER_REQUIRED_FIELDS,
    MAX_CHARACTERS_PER_USER
)

# Cria blueprint de personagens
character_bp = Blueprint('character', __name__)


# ========================================
# DECORATORS
# ========================================

def require_login(f):
    """
    Decorator para verificar se usuário está logado
    
    Uso:
        @character_bp.route('/rota')
        @require_login
        def minha_rota():
            ...
    """
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return error_response('Você precisa estar logado', 401)
        return f(*args, **kwargs)
    
    return decorated_function


# ========================================
# ROTAS
# ========================================

@character_bp.route('/', methods=['GET'])
@require_login
def get_characters():
    """
    GET /api/characters
    Retorna todos os personagens do usuário logado
    """
    user_id = session['user_id']
    
    # Busca personagens do usuário
    characters = Character.query.filter_by(user_id=user_id).all()
    
    # Retorna lista de personagens
    return success_response(
        'Personagens encontrados',
        data={
            'characters': [char.to_dict() for char in characters],
            'count': len(characters)
        }
    )


@character_bp.route('/<int:char_id>', methods=['GET'])
@require_login
def get_character(char_id):
    """
    GET /api/characters/<id>
    Retorna um personagem específico do usuário logado
    """
    user_id = session['user_id']
    
    # Busca personagem específico (filtra por user_id para segurança)
    character = Character.query.filter_by(id=char_id, user_id=user_id).first()
    
    if not character:
        return error_response('Personagem não encontrado', 404)
    
    # Retorna personagem
    return success_response(
        'Personagem encontrado',
        data=character.to_dict()
    )


@character_bp.route('/', methods=['POST'])
@require_login
def create_character():
    """
    POST /api/characters
    Cria novo personagem
    Body: { name, class, province, element, charm, item, strength, ... }
    """
    user_id = session['user_id']
    data = request.get_json()
    
    # Verifica limite de personagens (máximo 3)
    character_count = Character.query.filter_by(user_id=user_id).count()
    
    if character_count >= MAX_CHARACTERS_PER_USER:
        return error_response(
            f'Você já tem {MAX_CHARACTERS_PER_USER} personagens. Exclua um para criar outro.',
            400
        )
    
    # Valida campos obrigatórios (usando função de utils.py)
    error_msg, status_code = validate_required_fields(data, CHARACTER_REQUIRED_FIELDS)
    if error_msg:
        return error_response(error_msg, status_code)
    
    # Prepara dados do personagem (usando função de utils.py)
    character_data = prepare_character_data(data, user_id)
    
    # Cria personagem usando unpacking do dicionário
    new_character = Character(**character_data)
    
    # Salva no banco
    db.session.add(new_character)
    db.session.commit()
    
    # Retorna sucesso
    return success_response(
        'Personagem criado com sucesso!',
        data={'character': new_character.to_dict()},
        status_code=201
    )


@character_bp.route('/<int:char_id>', methods=['DELETE'])
@require_login
def delete_character(char_id):
    """
    DELETE /api/characters/<id>
    Deleta um personagem do usuário logado
    """
    user_id = session['user_id']
    
    # Busca personagem (filtra por user_id para segurança)
    character = Character.query.filter_by(id=char_id, user_id=user_id).first()
    
    if not character:
        return error_response('Personagem não encontrado', 404)
    
    # Deleta personagem
    db.session.delete(character)
    db.session.commit()
    
    # Retorna sucesso
    return success_response('Personagem deletado com sucesso!')