"""
test_models.py - Testa validações dos modelos
Testa se as melhorias do models.py estão funcionando
"""

from app import create_app
from models import db, User, Character

# Cria aplicação para testar
app = create_app()

def print_test_header(test_name):
    """Imprime cabeçalho bonito para cada teste"""
    print(f"\n{'='*60}")
    print(f"TESTE: {test_name}")
    print(f"{'='*60}")

def test_user_validations():
    """Testa validações do modelo User"""
    
    with app.app_context():
        print_test_header("Validações de Username")
        
        # ========================================
        # TESTE 1: Username muito curto (DEVE FALHAR)
        # ========================================
        print("\nTeste 1: Username com 2 caracteres (deve dar erro)")
        try:
            user = User(username='ab')
            user.set_password('1234')
            db.session.add(user)
            db.session.commit()
            print("❌ FALHOU: Deveria ter dado erro, mas salvou!")
        except ValueError as e:
            print(f"✅ PASSOU: Erro capturado corretamente → {e}")
            db.session.rollback()  # Desfaz tentativa de salvar
        
        # ========================================
        # TESTE 2: Username com espaços extras (DEVE FUNCIONAR E LIMPAR)
        # ========================================
        print("\nTeste 2: Username com espaços extras (deve limpar)")
        try:
            user = User(username='  paulo  ')  # Espaços antes e depois
            user.set_password('1234')
            db.session.add(user)
            db.session.commit()
            
            # Verifica se limpou os espaços
            if user.username == 'paulo':
                print(f"✅ PASSOU: Username limpou espaços → '{user.username}'")
            else:
                print(f"❌ FALHOU: Username deveria ser 'paulo', mas é '{user.username}'")
            
            # Limpa para próximo teste
            db.session.delete(user)
            db.session.commit()
        except Exception as e:
            print(f"❌ FALHOU: {e}")
            db.session.rollback()
        
        # ========================================
        # TESTE 3: Password muito curta (DEVE FALHAR)
        # ========================================
        print("\nTeste 3: Password com 3 caracteres (deve dar erro)")
        try:
            user = User(username='teste123')
            user.set_password('123')  # Menos de 4 caracteres
            print("❌ FALHOU: Deveria ter dado erro!")
        except ValueError as e:
            print(f"✅ PASSOU: Erro capturado corretamente → {e}")
        
        # ========================================
        # TESTE 4: __repr__ funciona? (TESTE DE DEBUG)
        # ========================================
        print("\nTeste 4: Método __repr__ (para debug)")
        try:
            user = User(username='paulo_teste')
            user.set_password('1234')
            db.session.add(user)
            db.session.commit()
            
            repr_result = repr(user)
            print(f"Resultado do repr(): {repr_result}")
            
            if 'paulo_teste' in repr_result and '#' in repr_result:
                print("✅ PASSOU: __repr__ está formatado corretamente")
            else:
                print("❌ FALHOU: __repr__ não está no formato esperado")
            
            # Limpa
            db.session.delete(user)
            db.session.commit()
        except Exception as e:
            print(f"❌ FALHOU: {e}")
            db.session.rollback()


def test_character_validations():
    """Testa validações do modelo Character"""
    
    with app.app_context():
        print_test_header("Validações de Personagem")
        
        # Primeiro cria um usuário para associar personagens
        user = User(username='teste_char')
        user.set_password('1234')
        db.session.add(user)
        db.session.commit()
        
        # ========================================
        # TESTE 5: Nome vazio (DEVE FALHAR)
        # ========================================
        print("\nTeste 5: Personagem com nome vazio (deve dar erro)")
        try:
            char = Character(
                user_id=user.id,
                name='   ',  # Só espaços
                char_class='Guerreiro',
                province='Norte',
                element='Fogo',
                charm='Espada',
                item='Poção',
                strength=10, defense=10, intelligence=10, spirit=10, agility=10
            )
            db.session.add(char)
            db.session.commit()
            print("❌ FALHOU: Deveria ter dado erro!")
        except ValueError as e:
            print(f"✅ PASSOU: Erro capturado corretamente → {e}")
            db.session.rollback()
        
        # ========================================
        # TESTE 6: Atributo fora do intervalo (DEVE FALHAR)
        # ========================================
        print("\nTeste 6: Atributo strength=25 (deve dar erro)")
        try:
            char = Character(
                user_id=user.id,
                name='Teste',
                char_class='Guerreiro',
                province='Norte',
                element='Fogo',
                charm='Espada',
                item='Poção',
                strength=25,  # Acima de 20!
                defense=10, intelligence=10, spirit=10, agility=10
            )
            db.session.add(char)
            db.session.commit()
            print("❌ FALHOU: Deveria ter dado erro!")
        except ValueError as e:
            print(f"✅ PASSOU: Erro capturado corretamente → {e}")
            db.session.rollback()
        
        # ========================================
        # TESTE 7: Personagem válido (DEVE FUNCIONAR)
        # ========================================
        print("\nTeste 7: Personagem válido (deve salvar)")
        try:
            char = Character(
                user_id=user.id,
                name='Aragorn',
                char_class='Guerreiro',
                province='Norte',
                element='Fogo',
                charm='Espada Ancestral',
                item='Mapa',
                strength=15, defense=12, intelligence=8, spirit=10, agility=11
            )
            db.session.add(char)
            db.session.commit()
            print(f"✅ PASSOU: Personagem criado → {repr(char)}")
            
            # ========================================
            # TESTE 8: Método total_attributes() (DEVE RETORNAR 56)
            # ========================================
            print(f"\nTeste 8: Método total_attributes()")
            total = char.total_attributes()
            expected = 15 + 12 + 8 + 10 + 11  # = 56
            
            if total == expected:
                print(f"✅ PASSOU: Total de atributos = {total}")
            else:
                print(f"❌ FALHOU: Esperado {expected}, mas obteve {total}")
            
            # ========================================
            # TESTE 9: to_dict() inclui total_attributes? (VERIFICAÇÃO)
            # ========================================
            print(f"\nTeste 9: to_dict() inclui total_attributes")
            char_dict = char.to_dict()
            
            if 'total_attributes' in char_dict:
                print(f"✅ PASSOU: to_dict() inclui total_attributes = {char_dict['total_attributes']}")
            else:
                print("❌ FALHOU: to_dict() não inclui total_attributes")
            
            # Limpa personagem
            db.session.delete(char)
            db.session.commit()
            
        except Exception as e:
            print(f"❌ FALHOU: {e}")
            db.session.rollback()
        
        # Limpa usuário de teste
        db.session.delete(user)
        db.session.commit()


def test_user_character_relationship():
    """Testa relacionamento User <-> Character"""
    
    with app.app_context():
        print_test_header("Relacionamento User ↔ Character")
        
        # Cria usuário
        user = User(username='relacao_teste')
        user.set_password('1234')
        db.session.add(user)
        db.session.commit()
        
        # ========================================
        # TESTE 10: to_dict() do User mostra character_count
        # ========================================
        print("\nTeste 10: User.to_dict() mostra character_count")
        user_dict = user.to_dict()
        
        if 'character_count' in user_dict:
            print(f"✅ PASSOU: character_count presente = {user_dict['character_count']}")
        else:
            print("❌ FALHOU: character_count não está no to_dict()")
        
        # Cria 2 personagens
        char1 = Character(
            user_id=user.id, name='Char1', char_class='Guerreiro',
            province='Norte', element='Fogo', charm='Espada', item='Poção',
            strength=10, defense=10, intelligence=10, spirit=10, agility=10
        )
        char2 = Character(
            user_id=user.id, name='Char2', char_class='Mago',
            province='Sul', element='Água', charm='Cajado', item='Livro',
            strength=5, defense=5, intelligence=15, spirit=12, agility=8
        )
        db.session.add(char1)
        db.session.add(char2)
        db.session.commit()
        
        # ========================================
        # TESTE 11: character_count atualiza corretamente
        # ========================================
        print("\nTeste 11: character_count atualiza após criar personagens")
        user_dict = user.to_dict()
        
        if user_dict['character_count'] == 2:
            print(f"✅ PASSOU: character_count = {user_dict['character_count']}")
        else:
            print(f"❌ FALHOU: Esperado 2, obteve {user_dict['character_count']}")
        
        # ========================================
        # TESTE 12: Cascade delete (deletar user deleta personagens)
        # ========================================
        print("\nTeste 12: Deletar user deleta personagens automaticamente")
        user_id = user.id
        
        db.session.delete(user)
        db.session.commit()
        
        # Tenta buscar personagens do usuário deletado
        remaining_chars = Character.query.filter_by(user_id=user_id).count()
        
        if remaining_chars == 0:
            print("✅ PASSOU: Personagens foram deletados em cascata")
        else:
            print(f"❌ FALHOU: Ainda existem {remaining_chars} personagens órfãos")


# ========================================
# EXECUTAR TODOS OS TESTES
# ========================================

if __name__ == '__main__':
    print("\n" + "="*60)
    print("INICIANDO BATERIA DE TESTES DO MODELS.PY")
    print("="*60)
    
    # Recria banco limpo para testes
    with app.app_context():
        db.drop_all()  # Deleta tudo
        db.create_all()  # Recria tabelas
        print("✅ Banco de dados resetado para testes")
    
    # Executa testes
    test_user_validations()
    test_character_validations()
    test_user_character_relationship()
    
    print("\n" + "="*60)
    print("TESTES FINALIZADOS!")
    print("="*60 + "\n")