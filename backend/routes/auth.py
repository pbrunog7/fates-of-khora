"""
routes/auth.py - Rotas de autenticação
Registro, login, logout, verificação de sessão e alteração de senha
Usa werkzeug.security para hashing (compatível com models.py existente)
"""

from flask import Blueprint, request, session, jsonify
from models import db, User
from utils import validate_username, validate_password

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/register', methods=['POST'])
def register():
    """Cria nova conta de usuário com senha criptografada"""
    
    data = request.get_json()
    username = data.get('username', '').strip()
    password = data.get('password', '')
    
    # Validações usando funções de utils.py
    username_valid, username_error = validate_username(username)
    if not username_valid:
        return jsonify({'error': username_error}), 400
    
    password_valid, password_error = validate_password(password)
    if not password_valid:
        return jsonify({'error': password_error}), 400
    
    # Verifica se usuário já existe
    existing_user = User.query.filter_by(username=username).first()
    if existing_user:
        return jsonify({'error': 'Nome de usuário já existe'}), 409
    
    # Cria novo usuário
    try:
        new_user = User(username=username)
        new_user.set_password(password)  # Método do models.py que usa werkzeug
        
        db.session.add(new_user)
        db.session.commit()
        
        return jsonify({
            'message': 'Conta criada com sucesso!',
            'user': new_user.to_dict()
        }), 201
        
    except ValueError as e:
        # Erros de validação do modelo (validators)
        return jsonify({'error': str(e)}), 400
        
    except Exception as e:
        db.session.rollback()
        print(f"Erro ao criar usuário: {e}")
        return jsonify({'error': 'Erro ao criar conta'}), 500


@auth_bp.route('/login', methods=['POST'])
def login():
    """Faz login verificando hash da senha"""
    
    data = request.get_json()
    username = data.get('username', '').strip()
    password = data.get('password', '')
    
    if not username or not password:
        return jsonify({'error': 'Usuário e senha são obrigatórios'}), 400
    
    # Busca usuário
    user = User.query.filter_by(username=username).first()
    
    # Verifica senha usando método check_password do models.py
    if not user or not user.check_password(password):
        return jsonify({'error': 'Usuário ou senha incorretos'}), 401
    
    # Cria sessão
    session['user_id'] = user.id
    session['username'] = user.username
    
    return jsonify({
        'message': 'Login realizado com sucesso!',
        'user': user.to_dict()
    }), 200


@auth_bp.route('/logout', methods=['POST'])
def logout():
    """Faz logout do usuário"""
    session.clear()
    return jsonify({'message': 'Logout realizado com sucesso!'}), 200


@auth_bp.route('/check', methods=['GET'])
def check_session():
    """Verifica se usuário está logado"""
    
    if 'user_id' in session:
        return jsonify({
            'logged_in': True,
            'user': {
                'id': session['user_id'],
                'username': session['username']
            }
        }), 200
    
    return jsonify({'logged_in': False}), 200


@auth_bp.route('/change-password', methods=['POST'])
def change_password():
    """
    NOVA ROTA - Permite usuário logado alterar sua senha
    
    Corpo da requisição (JSON):
    {
        "currentPassword": "senha_atual",
        "newPassword": "senha_nova"
    }
    
    Retorna:
        200: Senha alterada com sucesso
        400: Dados inválidos
        401: Não autorizado ou senha atual incorreta
        404: Usuário não encontrado
        500: Erro no servidor
    """
    
    # Verifica se está logado
    if 'user_id' not in session:
        return jsonify({'error': 'Não autorizado. Faça login primeiro.'}), 401
    
    data = request.get_json()
    current_password = data.get('currentPassword', '')
    new_password = data.get('newPassword', '')
    
    # Validações básicas
    if not current_password or not new_password:
        return jsonify({'error': 'Senha atual e nova senha são obrigatórias'}), 400
    
    # Valida nova senha usando função de utils.py
    password_valid, password_error = validate_password(new_password)
    if not password_valid:
        return jsonify({'error': password_error}), 400
    
    # Busca usuário logado
    user = User.query.get(session['user_id'])
    if not user:
        return jsonify({'error': 'Usuário não encontrado'}), 404
    
    # Verifica se senha atual está correta
    if not user.check_password(current_password):
        return jsonify({'error': 'Senha atual incorreta'}), 401
    
    # Verifica se nova senha é diferente da atual
    if user.check_password(new_password):
        return jsonify({'error': 'Nova senha deve ser diferente da atual'}), 400
    
    # Atualiza senha
    try:
        user.set_password(new_password)  # Método do models.py
        db.session.commit()
        
        return jsonify({'message': 'Senha alterada com sucesso!'}), 200
        
    except ValueError as e:
        # Erros de validação (ex: senha muito curta)
        return jsonify({'error': str(e)}), 400
        
    except Exception as e:
        db.session.rollback()
        print(f"Erro ao alterar senha: {e}")
        return jsonify({'error': 'Erro ao alterar senha'}), 500