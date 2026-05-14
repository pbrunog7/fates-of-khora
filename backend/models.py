"""
models.py - Define a estrutura do banco de dados
Tabelas: User (usuários) e Character (personagens)
"""

from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
from sqlalchemy import CheckConstraint
from sqlalchemy.orm import validates

# Inicializa SQLAlchemy (será configurado no app.py)
db = SQLAlchemy()


class User(db.Model):
    """
    Tabela de Usuários
    Cada usuário pode ter até 3 personagens
    """
    __tablename__ = 'users'
    
    # ========================================
    # COLUNAS DA TABELA
    # ========================================
    
    id = db.Column(db.Integer, primary_key=True)
    
    # Username: 3-20 caracteres, único, obrigatório
    username = db.Column(
        db.String(80), 
        unique=True,           # Não pode ter dois usuários com mesmo nome
        nullable=False,        # Campo obrigatório (não aceita NULL)
        index=True             # Cria índice para buscas rápidas
    )
    
    # Senha: hash de 200 caracteres, obrigatório
    password_hash = db.Column(db.String(200), nullable=False)
    
    # Data de criação: preenchida automaticamente
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # ========================================
    # RELACIONAMENTOS
    # ========================================
    
    # Relacionamento: Um usuário tem vários personagens
    # cascade='all, delete-orphan' → Quando deleta user, deleta personagens
    characters = db.relationship(
        'Character', 
        backref='owner',           # Acessa user via character.owner
        lazy=True,                 # Carrega personagens sob demanda
        cascade='all, delete-orphan'
    )
    
    # ========================================
    # VALIDAÇÕES CUSTOMIZADAS
    # ========================================
    
    @validates('username')
    def validate_username(self, key, username):
        """
        Valida username antes de salvar no banco
        
        Regras:
        - Não pode ser vazio
        - Mínimo 3 caracteres
        - Máximo 20 caracteres
        """
        if not username:
            raise ValueError('Username não pode ser vazio')
        
        if len(username) < 3:
            raise ValueError('Username deve ter pelo menos 3 caracteres')
        
        if len(username) > 20:
            raise ValueError('Username deve ter no máximo 20 caracteres')
        
        return username.strip()  # Remove espaços extras
    
    # ========================================
    # MÉTODOS
    # ========================================
    
    def set_password(self, password):
        """
        Gera hash seguro da senha
        
        Explicação:
        - Nunca salvamos senha em texto puro no banco
        - Geramos um "hash" (texto embaralhado impossível de reverter)
        - Quando user faz login, comparamos hash da senha digitada com hash salvo
        """
        if not password:
            raise ValueError('Password não pode ser vazio')
        
        if len(password) < 4:
            raise ValueError('Password deve ter pelo menos 4 caracteres')
        
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        """
        Verifica se a senha está correta
        
        Retorna:
            True se senha correta, False se incorreta
        """
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        """
        Converte usuário para dicionário (sem senha)
        
        Usado para enviar dados pro frontend via JSON
        """
        return {
            'id': self.id,
            'username': self.username,
            'created_at': self.created_at.isoformat(),
            'character_count': len(self.characters)  # Quantidade de personagens
        }
    
    def __repr__(self):
        """
        Representação do objeto para debug
        
        Quando você faz print(user), mostra isso:
        <User #1: paulo>
        """
        return f'<User #{self.id}: {self.username}>'


class Character(db.Model):
    """
    Tabela de Personagens
    Armazena todos os dados do personagem criado
    """
    __tablename__ = 'characters'
    
    # ========================================
    # COLUNAS DA TABELA
    # ========================================
    
    id = db.Column(db.Integer, primary_key=True)
    
    # Chave estrangeira: liga personagem ao usuário dono
    user_id = db.Column(
        db.Integer, 
        db.ForeignKey('users.id'),  # Referencia tabela users
        nullable=False,
        index=True                  # Índice para buscas rápidas
    )
    
    # Dados básicos do personagem
    name = db.Column(db.String(100), nullable=False)
    char_class = db.Column(db.String(50), nullable=False)  # 'class' é palavra reservada
    province = db.Column(db.String(50), nullable=False)
    element = db.Column(db.String(50), nullable=False)
    charm = db.Column(db.String(50), nullable=False)
    item = db.Column(db.String(50), nullable=False)
    
    # Atributos numéricos com restrições
    strength = db.Column(
        db.Integer, 
        nullable=False,
        # CheckConstraint valida no nível do banco de dados
        # Força valor entre 1 e 20
    )
    defense = db.Column(db.Integer, nullable=False)
    intelligence = db.Column(db.Integer, nullable=False)
    spirit = db.Column(db.Integer, nullable=False)
    agility = db.Column(db.Integer, nullable=False)
    
    # Data de criação
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # ========================================
    # CONSTRAINTS (Restrições no Banco)
    # ========================================
    
    # Garante que atributos estão entre 1 e 20
    __table_args__ = (
        CheckConstraint('strength >= 1 AND strength <= 20', name='check_strength'),
        CheckConstraint('defense >= 1 AND defense <= 20', name='check_defense'),
        CheckConstraint('intelligence >= 1 AND intelligence <= 20', name='check_intelligence'),
        CheckConstraint('spirit >= 1 AND spirit <= 20', name='check_spirit'),
        CheckConstraint('agility >= 1 AND agility <= 20', name='check_agility'),
    )
    
    # ========================================
    # VALIDAÇÕES CUSTOMIZADAS
    # ========================================
    
    @validates('name')
    def validate_name(self, key, name):
        """Valida nome do personagem"""
        if not name or not name.strip():
            raise ValueError('Nome do personagem não pode ser vazio')
        
        if len(name) > 100:
            raise ValueError('Nome deve ter no máximo 100 caracteres')
        
        return name.strip()
    
    @validates('strength', 'defense', 'intelligence', 'spirit', 'agility')
    def validate_attributes(self, key, value):
        """
        Valida atributos numéricos
        
        Garante que todos os atributos estão entre 1 e 20
        """
        if not isinstance(value, int):
            raise ValueError(f'{key} deve ser um número inteiro')
        
        if value < 1 or value > 20:
            raise ValueError(f'{key} deve estar entre 1 e 20')
        
        return value
    
    # ========================================
    # MÉTODOS
    # ========================================
    
    def to_dict(self):
        """
        Converte personagem para dicionário
        
        Usado para enviar dados pro frontend via JSON
        """
        return {
            'id': self.id,
            'user_id': self.user_id,
            'name': self.name,
            'class': self.char_class,  # Retorna como 'class' no JSON
            'province': self.province,
            'element': self.element,
            'charm': self.charm,
            'item': self.item,
            'strength': self.strength,
            'defense': self.defense,
            'intelligence': self.intelligence,
            'spirit': self.spirit,
            'agility': self.agility,
            'created_at': self.created_at.isoformat(),
            'total_attributes': self.total_attributes()  # Soma dos atributos
        }
    
    def total_attributes(self):
        """
        Calcula soma total de todos os atributos
        
        Exemplo: Se força=10, defesa=8, etc → retorna 50
        """
        return (
            self.strength + 
            self.defense + 
            self.intelligence + 
            self.spirit + 
            self.agility
        )
    
    def __repr__(self):
        """
        Representação do objeto para debug
        
        Exemplo: <Character #1: Aragorn (Guerreiro)>
        """
        return f'<Character #{self.id}: {self.name} ({self.char_class})>'