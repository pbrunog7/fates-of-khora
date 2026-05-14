<div align="center">
  <img src="./screenshots/logo.png" alt="Fates of Khora" width="800"/>
  
  <p><strong>Um sistema de criação de personagens para jogos de RPG.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-18.0-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React"/>
    <img src="https://img.shields.io/badge/Flask-3.1-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask"/>
    <img src="https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python"/>
    <img src="https://img.shields.io/badge/Status-Completo-success?style=for-the-badge" alt="Status"/>
  </p>
  
</div>

---

## 📖 Sobre o Projeto

**Fates of Khora** é um sistema de criação e gerenciamento de personagens para RPG, desenvolvido como projeto de portfólio. O jogo oferece uma experiência imersiva com sistema de autenticação, personalização de personagens e interface visual com animações e áudio.

### 🎯 Objetivo

Criar uma aplicação full-stack que contém:
- Desenvolvimento frontend com React
- Backend com Flask e SQLAlchemy
- Segurança com hash de senhas
- Gerenciamento de estado e contexto
- Design responsivo e animações
- Sistema de áudio interativo

---

## 💻 Sobre o Desenvolvimento

### Transição de Carreira e Aprendizado

Este projeto marca minha transição da Psicologia para o desenvolvimento full-stack, utilizando metodologia de AI-Paired Development. O processo envolveu uso de IA como ferramenta de aprendizado técnico, combinado com integração hands-on, debugging iterativo e decisões arquiteturais fundamentadas.

O desenvolvimento incluiu resolução de dezenas de desafios técnicos reais: problemas de CORS, sincronização frontend-backend, conflitos de dependências, autoplay de áudio em navegadores, gerenciamento de estado com Context API e implementação de sistema de áudio singleton que persiste entre componentes React.

### Filosofia de Desenvolvimento

O futuro do desenvolvimento está em usar IA como ferramenta de aceleração, não de substituição. Este projeto demonstra aprendizado rápido de tecnologias complexas, integração de sistemas full-stack e entrega de produto funcional em 60 dias por alguém em transição de carreira.

### Stack Técnico Aplicado

Arquitetura REST API, autenticação com hash e sessões server-side, Context API para gerenciamento de estado, Web Audio API, renderização de sprites com PixiJS, SQLAlchemy ORM, roteamento SPA, debugging de aplicações full-stack e documentação de código.

---

## ✨ Features

✅ **Sistema de Autenticação**
  - Registro de usuários
  - Login/Logout seguro
  - Hash de senhas com Werkzeug
  - Alteração de senha
  - Sessões persistentes
  <br>

✅ **Criação de Personagens**
  - Escolha de classe
  - Seleção de província
  - Elemento-Mestre
  - Amuleto de nascimento
  - Item de jornada
  - Sistema de atributos dinâmicos
  <br>

✅ **Gerenciamento de Personagens**
  - Até 3 personagens por usuário
  - Visualização detalhada
  - Exclusão com confirmação
  - Sprites animados com PIXI.js
  <br>

✅ **Sistema de Áudio**
  - Música de fundo
  - Efeitos sonoros
  - Fade-in/Fade-out
  - Sistema de mute
  <br>

✅ **Interface Profissional**
  - Design temático medieval/fantasia
  - Animações e transições suaves
  - Feedback visual em todas ações
  - Modais de confirmação

---

## 🛠️ Tecnologias Utilizadas

### **Frontend**
- React 18.0
- React Router
- Axios (requisições HTTP)
- PIXI.js (renderização de sprites)
- Web Audio API
- CSS3 (animações e variáveis)

### **Backend**
- Python 3.11
- Flask 3.1
- Flask-SQLAlchemy (ORM)
- Flask-CORS
- Flask-Session
- Werkzeug (hash de senhas)
- SQLite (banco de dados)

---

## 📦 Instalação

### **Pré-requisitos**
- Node.js 16+ e npm
- Python 3.11+
- pip

---

### **Backend (Flask)**

#### 1. Navegue até a pasta do backend
```bash
cd backend
```

#### 2. Crie um ambiente virtual
```bash
python -m venv venv
```

#### 3. Ative o ambiente virtual

**Windows (PowerShell/CMD):**
```bash
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

**Confirme que está ativado:** Deve aparecer `(venv)` no início da linha do terminal.

#### 4. Instale as dependências
```bash
pip install -r requirements.txt
```

#### 5. Execute o servidor
```bash
python app.py
```

✅ **Backend rodando em:** `http://localhost:5000`

---

### **Frontend (React)**

#### 1. Navegue até a pasta do frontend
```bash
cd frontend
```

#### 2. Instale as dependências
```bash
npm install
```

#### 3. Execute a aplicação
```bash
npm start
```

✅ **Frontend rodando em:** `http://localhost:3000`

---

## 🎮 Como Usar

1. **Acesse** `http://localhost:3000`
2. **Crie uma conta** clicando em "Login" → "Criar conta"
3. **Faça login** com suas credenciais
4. **Clique em "Começar"** para acessar seus personagens
5. **Crie um personagem** seguindo o fluxo guiado:
   - Nome → Classe → Província → Elemento → Amuleto → Item
6. **Gerencie** seus personagens (visualizar, excluir)
7. **Altere sua senha** clicando em "Alterar Senha" no menu

---

## 🧪 Testes

### **Testes do Backend**
```bash
# Navegue até o backend
cd backend

# Ative o ambiente virtual
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Execute os testes
pytest tests/
```

---

## 💡 Dicas

- **Ambiente virtual:** Sempre ative o `venv` antes de trabalhar no backend
- **Desativar venv:** Use o comando `deactivate` quando terminar
- **Primeira execução:** O banco de dados SQLite será criado automaticamente na pasta `instance/`
- **Porta ocupada:** Se a porta 5000 ou 3000 estiver em uso, o terminal mostrará um erro. Finalize o processo que está usando a porta ou altere a porta no código

---

## 📁 Estrutura do Projeto
```
fates-of-khora/
├── backend/
│   ├── routes/
│   │   ├── auth.py              # Rotas de autenticação
│   │   └── character.py         # Rotas de personagens
│   ├── tests/
│   │   ├── test_api.py          # Testa rotas da API
│   │   └── test_models.py       # Testa modelos do banco
│   ├── app.py                   # Aplicação Flask principal
│   ├── models.py                # Modelos do banco de dados
│   ├── utils.py                 # Funções auxiliares e validações
│   └── requirements.txt         # Dependências Python
│
├── frontend/
│   ├── public/
│   │   ├── icons/               # Ícones do jogo
│   │   ├── sounds/              # Efeitos sonoros e música
│   │   ├── sprites/             # Sprites dos personagens
│   │   ├── favicon.ico          # Favicon do projeto
│   │   └── index.html           # HTML principal
│   ├── src/
│   │   ├── assets/              # Imagens, sprites e backgrounds
│   │   ├── components/          # Componentes React reutilizáveis
│   │   ├── context/             # Context API (AuthContext)
│   │   ├── data/                # Dados estáticos do jogo
│   │   ├── fonts/               # Fontes do projeto
│   │   ├── hooks/               # Custom hooks (useFadeTransition)
│   │   ├── pages/               # Páginas principais
│   │   ├── styles/              # CSS global e variáveis
│   │   ├── utils/               # Utilitários (API, audioManager)
│   │   ├── App.css              # Estilos globais do App
│   │   ├── App.jsx              # Componente raiz da aplicação
│   │   └── index.js             # Ponto de entrada do React
│   ├── package.json             # Dependências Node.js
│   └── package-lock.json        # Lock de versões
│
├── screenshots/                 # Screenshots para documentação
└── CREDITS.md                   # Créditos aos criadores dos assets utilizados
└── README.md                    # Documentação do projeto
```

---

## 🔒 Segurança

- **Hash de Senhas**: Werkzeug utilizado para criptografia segura
- **Sessões**: Flask-Session com armazenamento server-side
- **Validações**: Backend valida todos os inputs
- **CORS**: Configurado para aceitar apenas origem permitida

---

## 📸 Screenshots

<table>
<tr>
<td width="50%">
  <img src="./screenshots/01-main-menu.png" alt="Menu"/>
  <p align="center"><em>Menu principal</em></p>
</td>
<td width="50%">
  <img src="./screenshots/02-login.png" alt="Login"/>
  <p align="center"><em>Tela de login</em></p>
</td>
</tr>
<tr>
<td width="50%">
  <img src="./screenshots/03-character-slots.png" alt="Slots"/>
  <p align="center"><em>Slots de personagens</em></p>
</td>
<td width="50%">
  <img src="./screenshots/04-character-customization.png" alt="Criação"/>
  <p align="center"><em>Criação de personagem</em></p>
</td>
</tr>
<tr>
<td width="50%">
  <img src="./screenshots/05-finalized-character.png" alt="Slots"/>
  <p align="center"><em>Personagem finalizado</em></p>
</td>
<td width="50%">
  <img src="./screenshots/06-character-slots-fill.png" alt="Criação"/>
  <p align="center"><em>Slots de personagens</em></p>
</td>
</tr>
</table>

---

## 👨‍💻 Autor

**Paulo Gomes** - Desenvolvedor Full Stack
📍 São Paulo, Brasil

---

## 🎨 Créditos

### Música Original
Todas as músicas são **composições próprias**, feitas especialmente para este projeto.

### Assets de Terceiros
Agradecimentos especiais aos criadores dos seguintes recursos:
- **Efeitos Sonoros**: dawith, curato, Timopy
- **Sprites**: Xiao Su Zao Shui
- **Background**: Eder Muniz
- **Ícones**: Henrique Lazarini (7Soul1)
- **Fonte**: YukiPixels

Veja [CREDITS.md](./CREDITS.md) para atribuições detalhadas.

---

## 📄 Licença

Este projeto foi desenvolvido para fins de portfólio.