# 🏋️ Eu Meu Personal Training - Instruções de Instalação

## 📦 Conteúdo do Projeto

Este arquivo contém o aplicativo completo "Eu Meu Personal Training" com:

- ✅ **4 treinos completos** (A, B, C, D)
- ✅ **26 exercícios principais** com vídeos
- ✅ **31 vídeos demonstrativos** (13MB de vídeos)
- ✅ **Sistema de cargas personalizado**
- ✅ **Histórico e progresso**
- ✅ **Interface mobile responsiva**
- ✅ **PWA (Progressive Web App)**

## 🚀 Como Instalar e Executar

### 1. Extrair o Arquivo
```bash
# Para .tar.gz
tar -xzf eu-meu-personal-training-otimizado.tar.gz

# Para .zip
unzip eu-meu-personal-training-otimizado.zip
```

### 2. Instalar Dependências
```bash
cd eu-meu-personal-training
npm install
```

### 3. Executar Localmente
```bash
npm run dev
```
Acesse: http://localhost:5173

### 4. Gerar Build para Produção
```bash
npm run build
```
Os arquivos ficam na pasta `dist/`

## 🌐 Como Hospedar Gratuitamente

### Opção 1: Netlify (Recomendado)
1. Acesse https://netlify.com
2. Faça upload da pasta `dist/`
3. Pronto! URL gerada automaticamente

### Opção 2: Vercel
1. Acesse https://vercel.com
2. Conecte com GitHub
3. Import Project
4. Deploy automático

### Opção 3: GitHub Pages
1. Crie repositório no GitHub
2. Upload dos arquivos
3. Settings → Pages
4. Deploy automático

## 📁 Estrutura do Projeto

```
eu-meu-personal-training/
├── src/
│   ├── App.jsx                 # Componente principal
│   ├── data/workouts.js        # Dados dos treinos
│   ├── components/             # Componentes React
│   └── assets/videos/          # 31 vídeos dos exercícios
├── dist/                       # Build de produção
├── package.json               # Dependências
└── vite.config.js             # Configuração
```

## 🔧 Tecnologias Utilizadas

- **React 18** - Framework principal
- **Vite** - Build tool
- **Tailwind CSS** - Estilos
- **Lucide React** - Ícones
- **Local Storage** - Armazenamento de dados

## 📱 Funcionalidades

### Treinos Disponíveis:
- **Treino A:** Peito + Ombros (5 exercícios)
- **Treino B:** Pernas + Glúteo (7 exercícios)
- **Treino C:** Costas + Ombro post. + Lombar + Abs (7 exercícios)
- **Treino D:** Bíceps + Tríceps + Glúteo (7 exercícios)

### Recursos:
- ✅ Vídeos demonstrativos para cada exercício
- ✅ Sistema de cargas personalizável
- ✅ Histórico de evolução
- ✅ Cronômetros de descanso
- ✅ Estatísticas de progresso
- ✅ Interface mobile-first
- ✅ Funciona offline (PWA)

## 🆘 Suporte

Se tiver dúvidas:
1. Verifique se o Node.js está instalado (versão 16+)
2. Execute `npm install` na pasta do projeto
3. Use `npm run dev` para desenvolvimento
4. Use `npm run build` para produção

## 📄 Licença

Projeto desenvolvido para uso pessoal de personal training.

---

**Desenvolvido com ❤️ para seu sucesso fitness!** 💪
