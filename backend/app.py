"""
app.py - Aplicação Flask principal
"""

from flask import Flask
from flask_cors import CORS
from flask_session import Session
from datetime import timedelta
from models import db
import os

from routes.auth import auth_bp
from routes.character import character_bp


def create_app():
    """Factory function para criar e configurar a aplicação Flask"""
    
    app = Flask(__name__)
    
    # ========================================
    # CONFIGURAÇÕES
    # ========================================
    
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-key-insegura')
    
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    # SESSÃO PERSISTENTE
    app.config['SESSION_TYPE'] = 'filesystem'
    app.config['SESSION_PERMANENT'] = True
    app.config['SESSION_FILE_DIR'] = './flask_session'
    app.config['PERMANENT_SESSION_LIFETIME'] = timedelta(days=7)
    
    # Inicializa Flask-Session
    Session(app)
    
    CORS(app, supports_credentials=True)
    
    # ========================================
    # INICIALIZAÇÃO
    # ========================================
    
    db.init_app(app)
    
    with app.app_context():
        db.create_all()
        print("Banco de dados inicializado!")
    
    # ========================================
    # REGISTRO DE ROTAS
    # ========================================
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(character_bp, url_prefix='/api/characters')
    
    return app


if __name__ == '__main__':
    app = create_app()
    print("Servidor Flask rodando em http://localhost:5000")
    app.run(debug=True, port=5000)