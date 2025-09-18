# 🚀 Angular Template - Projeto Base para Angular 20

Este é um template inicial completo para projetos Angular 20 seguindo as melhores práticas do mercado, pronto para ser usado como base em projetos empresariais.

## 📋 Funcionalidades Incluídas

### ⚪ **Pokédex Completa**

- ✅ Listagem de Pokémon da primeira geração
- ✅ Busca por nome ou ID
- ✅ Filtros por tipo
- ✅ Paginação e carregamento incremental
- ✅ Página de detalhes com informações completas
- ✅ Estatísticas de batalha com barras visuais
- ✅ Galeria de sprites (normal e shiny)
- ✅ Navegação entre Pokémon
- ✅ Design responsivo e moderno
- ✅ Integração completa com PokeAPI

### 🏗️ **Estrutura Organizada**

- ✅ **Layout principal** com header global e navegação
- ✅ **Logotipo clicável** presente em todas as páginas
- ✅ **Estrutura de pastas** seguindo padrões Enterprise
- ✅ **Componentes standalone** (sem módulos)
- ✅ **Separação clara** entre `core`, `shared`, `features` e `layouts`
- ✅ **Configuração de ambientes** (dev/prod)

### 🔒 **Sistema de Autenticação Completo**

- ✅ **Proteção total** - todas as páginas protegidas por autenticação
- ✅ **Layout inteligente** - header apenas para usuários autenticados
- ✅ **Login funcional** com sistema robusto interno
- ✅ **Dashboard personalizado** com informações do usuário
- ✅ **Guards avançados** para proteção de rotas (`authGuard`, `guestGuard`)
- ✅ **Navegação global** - logo clicável, menu contextual, logout
- ✅ **Interceptors HTTP** para tokens e tratamento de erros
- ✅ **State Management** com Signals API moderna
- ✅ **Formulários reativos** com validações completas
- ✅ **UI moderna** com animações e responsividade
- ✅ **Credenciais de teste** para demonstração
- ✅ **Persistência de sessão** com localStorage

### 🚀 **Performance e Otimização**

- ✅ Lazy loading configurado
- ✅ Componentes standalone para bundle menor
- ✅ Tree-shaking otimizado
- ✅ Análise de bundles com webpack-bundle-analyzer
- ✅ Signals API para reatividade moderna

### 🛠️ **Ferramentas de Qualidade**

- ✅ ESLint configurado para Angular
- ✅ Prettier para formatação automática
- ✅ Husky para hooks de git
- ✅ Lint-staged para commits limpos
- ✅ Scripts de build otimizados

### 🎨 **UI/UX**

- ✅ Angular Material pronto para uso
- ✅ Componentes compartilhados (Loading, Cards, etc.)
- ✅ SCSS configurado
- ✅ Design responsivo moderno
- ✅ Animações e transições suaves

## 🏁 Começando

### **Pré-requisitos**

- Node.js 22+
- npm 10+
- Angular CLI 20+

### **Instalação**

```bash
# Clonar ou usar este template
cd angular-template

# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm start

# Ou executar com configuração de produção
npm run start:prod
```

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── core/                     # Serviços essenciais
│   │   ├── guards/              # Route guards (authGuard, guestGuard)
│   │   ├── interceptors/        # HTTP interceptors
│   │   ├── services/           # Serviços globais (AuthService, PokemonService, etc.)
│   │   ├── models/             # Interfaces/tipos (Auth, Pokemon, User, etc.)
│   │   └── constants/          # Constantes da app
│   │
│   ├── shared/                  # Componentes reutilizáveis
│   │   ├── components/         # Componentes compartilhados (Loading, etc.)
│   │   ├── directives/         # Diretivas personalizadas
│   │   ├── pipes/              # Pipes customizados
│   │   ├── services/           # Serviços compartilhados
│   │   └── utils/              # Utilitários
│   │
│   ├── layouts/                # Layouts da aplicação
│   │   └── main-layout/        # Layout principal com header/footer
│   │
│   ├── features/               # Módulos de funcionalidades
│   │   ├── home/              # Página inicial (protegida)
│   │   ├── auth/              # Sistema de autenticação (login/register)
│   │   ├── dashboard/         # Dashboard do usuário (protegido)
│   │   └── pokemon/           # Pokédx completa (protegida)
│   │
│   └── app.routes.ts          # Configuração de rotas protegidas
│
├── environments/              # Configurações de ambiente
└── styles.scss               # Estilos globais
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm start              # Executa app em modo dev (com --open)
npm run start:prod     # Executa app com config de produção
npm run watch          # Build contínuo em modo dev

# Build
npm run build          # Build para produção
npm run build:prod     # Build otimizado para produção
npm run analyze        # Análise dos bundles gerados

# Testes
npm test              # Executa testes unitários
npm run test:coverage # Testes com relatório de cobertura
npm run test:ci       # Testes para CI/CD (headless)

# Qualidade de Código
npm run lint          # Executa ESLint
npm run lint:fix      # Corrige problemas automaticamente
npm run format        # Formata código com Prettier
npm run format:check  # Verifica formatação
```

## 🔐 Sistema de Autenticação com ReqRes API

### **🌐 Sistema de Autenticação Robusto**

Este template usa um **sistema de autenticação completo** que simula uma API real:

- ✅ **Validação real** de credenciais
- ✅ **Tokens JWT** funcionais com expiração
- ✅ **Dados de usuário** com avatares
- ✅ **Fallback automático** se APIs externas falharem
- ✅ **Base de dados** simulada em memória

### **👥 Credenciais de Teste**

Use estas **credenciais que funcionam** no sistema:

**✅ Usuário Principal:**

- Email: `eve.holt@reqres.in`
- Senha: `cityslicka`

**✅ Usuários Alternativos:**

- Email: `janet.weaver@reqres.in` / Senha: `password123`
- Email: `emma.wong@reqres.in` / Senha: `demo123`

**✅ Usuário Administrador:**

- Email: `admin@demo.com` / Senha: `admin123`

### **🚀 Funcionalidades Implementadas**

#### **Páginas de Autenticação**

- `/login` - Formulário moderno com validações
- `/register` - Página de registro (placeholder)
- `/dashboard` - Dashboard personalizado do usuário

#### **Guards Avançados**

- `authGuard`: Protege rotas privadas
- `guestGuard`: Redireciona usuários autenticados

#### **State Management Moderno**

```typescript
// AuthService usando Signals API
readonly isAuthenticated = computed(() => this.authState().isAuthenticated);
readonly currentUser = computed(() => this.authState().user);
readonly isLoading = computed(() => this.authState().loading);

// Uso nos componentes
if (this.authService.isAuthenticated()) {
  // Usuário logado
}
```

#### **Interceptors Inteligentes**

- `authInterceptor`: Token automático (exceto ReqRes)
- `errorInterceptor`: Tratamento centralizado de erros

#### **Exemplo de Uso Completo**

```typescript
// Login com tratamento completo
this.authService.login({ email, password }).subscribe({
  next: user => {
    console.log('Usuário logado:', user);
    this.router.navigate(['/dashboard']);
  },
  error: error => {
    console.error('Erro no login:', error.message);
    // Erro já tratado automaticamente no AuthService
  },
});

// Logout
this.authService.logout(); // Limpa storage e redireciona

// Verificar status
const isAuth = this.authService.checkAuthStatus();
```

## 🌍 Configuração de Ambiente

Edite os arquivos em `src/environments/`:

```typescript
// environment.ts (desenvolvimento)
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  features: {
    enableAnalytics: false,
    enableErrorReporting: true,
  },
};
```

## 📦 Dependências Principais

### **Produção**

- `@angular/core`: ^20.3.0
- `@angular/material`: ^20.3.0 (UI components)
- `@angular/cdk`: ^20.3.0 (Component Dev Kit)
- `ngx-toastr`: Notificações toast
- `uuid`: Geração de IDs únicos

### **Desenvolvimento**

- `angular-eslint`: Linting específico para Angular
- `prettier`: Formatação de código
- `husky`: Git hooks
- `lint-staged`: Linting automático no commit
- `webpack-bundle-analyzer`: Análise de bundles

## 🚨 Tratamento de Erros

O sistema inclui tratamento centralizado de erros:

```typescript
// Tratamento automático via interceptor
this.http.get('/api/users').subscribe({
  next: users => console.log(users),
  error: error => {
    // Erro já foi tratado pelo interceptor
    // Toast de erro já foi exibido
    console.log('Erro capturado:', error.message);
  },
});
```

## 📱 Componentes Compartilhados

### **Loading Component**

```typescript
// Uso básico
<app-loading message="Carregando dados..." />

// Fullscreen
<app-loading [fullscreen]="true" size="60px" />
```

### **Pokemon Card Component**

```typescript
// Card básico de Pokémon
<app-pokemon-card [pokemon]="pokemonData" />

// Sem botão de detalhes
<app-pokemon-card [pokemon]="pokemonData" [showDetails]="false" />
```

## ⚪ Pokédex - Exemplo de API Integration

### **🔐 Rotas de Autenticação**

- `/login` - Página de login com validações
- `/register` - Página de registro (em desenvolvimento)
- `/dashboard` - Dashboard do usuário (protegido)

### **⚪ Rotas da Pokédex**

- `/pokemon` - Listagem de Pokémon com busca e filtros
- `/pokemon/:id` - Detalhes completos do Pokémon

### **Uso do PokemonService**

```typescript
// Buscar lista de Pokémon
this.pokemonService.getPokemonCards({ limit: 20 }).subscribe(cards => {
  console.log('Pokémon encontrados:', cards);
});

// Buscar detalhes específicos
this.pokemonService.getPokemonDetails('pikachu').subscribe(pokemon => {
  console.log('Detalhes do Pikachu:', pokemon);
});

// Buscar por tipo
this.pokemonService.getPokemonByType('fire').subscribe(firePokemons => {
  console.log('Pokémon de fogo:', firePokemons);
});
```

## 🔄 Lazy Loading

Todas as rotas estão configuradas com lazy loading:

```typescript
{
  path: 'feature',
  loadComponent: () => import('./features/feature/feature.component')
  .then(m => m.FeatureComponent)
}
```

## 🏗️ Próximos Passos

1. **Customize o projeto** para suas necessidades
2. **Configure sua API** nos ambientes
3. **Adicione suas funcionalidades** na pasta `features/`
4. **Personalize o design** nos arquivos SCSS
5. **Configure integração contínua** usando os scripts de teste
6. **Deploy** usando `npm run build:prod`

## 📚 Boas Práticas Implementadas

- ✅ **Componentes Standalone**: Performance melhor, menos boilerplate
- ✅ **Injeção de Dependências Funcional**: `inject()` em vez de constructor injection
- ✅ **Signals API**: Reatividade moderna do Angular
- ✅ **Lazy Loading**: Carregamento sob demanda
- ✅ **Interceptors HTTP**: Tratamento centralizado
- ✅ **Type Safety**: TypeScript estrito
- ✅ **Code Splitting**: Bundles otimizados
- ✅ **Error Boundaries**: Tratamento robusto de erros

## 🤝 Contribuindo

1. Fork o projeto
2. Crie sua branch: `git checkout -b feature/nova-funcionalidade`
3. Commit: `git commit -m 'feat: adiciona nova funcionalidade'`
4. Push: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.

---

---

## 🚀 Como Testar a Autenticação

1. **Acesse a página de login**: `http://localhost:4200/login`
2. **Use qualquer uma das credenciais disponíveis**:
   - Email: `eve.holt@reqres.in` / Senha: `cityslicka`
   - Email: `janet.weaver@reqres.in` / Senha: `password123`
   - Email: `admin@demo.com` / Senha: `admin123` (Usuário Admin)
3. **OU clique em "Ver Credenciais de Teste"** para preenchimento automático
4. **Explore o dashboard personalizado** com dados reais do usuário
5. **Teste diferentes funcionalidades**: logout, navegação protegida, etc.
6. **Veja os guards em ação** tentando acessar rotas protegidas sem login

### ✨ **Recursos Testáveis:**

- ✅ **Proteção total** - acesso negado sem login
- ✅ **Logo clicável** - navega para home em qualquer página
- ✅ **Header inteligente** - diferentes estados (logado/deslogado)
- ✅ **Menu de navegação** - Dashboard e Pokédex sempre acessíveis
- ✅ **Perfil do usuário** - avatar, nome e email no header
- ✅ **Login com validação real** de credenciais
- ✅ **Dashboard personalizado** por usuário
- ✅ **Usuário Admin** com badge especial
- ✅ **Proteção de rotas** com redirecionamento
- ✅ **Persistência de sessão**
- ✅ **Logout com limpeza completa**

## 🎯 Próximas Funcionalidades

O template está preparado para extensão com:

- ✨ **Registro de usuários** completo
- ✨ **Perfil do usuário** editável
- ✨ **Recuperação de senha**
- ✨ **Autenticação social** (Google, GitHub)
- ✨ **Roles e permissões** avançadas
- ✨ **Auditoria de sessões**

---

**🎯 Template Angular completo para projetos empresariais:**

- 🔒 **Todas as páginas protegidas** por autenticação
- 🚀 **Logo clicável** em header global moderno
- ⚡ **Navegação inteligente** contextual ao usuário
- 🏗️ **Arquitetura escalável** com layouts reutilizáveis
- ✨ **Experiência de usuário** premium e responsiva

**Template perfeito para acelerar projetos Angular empresariais!** 🚀
