<h1 align="center">🔮 ClientHub — Painel Corporativo e Gestão de Clientes</h1>

<p align="center">
  O <strong>ClientHub</strong> é uma plataforma moderna de gestão corporativa projetada para centralizar o controle de dados, monitorar métricas operacionais e gerenciar carteiras de clientes em um ambiente unificado.
</p>

## 👥 Equipe do Projeto

O ClientHub foi idealizado e construído através do esforço colaborativo de:

Eduarda Aleixo — POO (Product Owner)<br>
Julio Aguiar — Scrum Master<br>
Jean Pedro — Desenvolvedor e Tester<br>
Laís Sousa — Desenvolvedora<br>
Wadssa Wacemberg — Documentação e Pesquisa

## 🎯 Objetivo

O projeto foi construído para fornecer uma interface administrativa de alta usabilidade e performance, simulando um ecossistema SaaS (Software as a Service) real focado na autonomia e inteligência operacional de equipes de administração.

## 🚀 Sobre o Projeto

O ClientHub conta com uma estética futurista em *dark mode* construída com gradientes em tons de cian, púrpura e rosa neon. O sistema é uma SPA (Single Page Application) que garante uma transição instantânea entre as telas, priorizando a organização de dados densos e flexibilidade em qualquer tamanho de tela.

- 📱 Interface com responsividade total (Mobile-First)
- 📊 Painel analítico com indicadores de retenção e volume de contas
- 🗃️ Tabela dinâmica com listagem, status e tratamento de planos
- 🖼️ Tratamento preventivo de erros de carregamento de mídia (*image fallbacks*)

## 🛠️ Tecnologias Utilizadas

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,ts,tailwind,git" height="40px" />
</p>

- **React:** Componentização avançada e gerenciamento de estados eficientes
- **TypeScript:** Tipagem estática para maior segurança e previsibilidade do código
- **Tailwind CSS (v4):** Estilização utilitária moderna de altíssima performance
- **React Router:** Roteamento dinâmico e navegação interna fluida

## ⚙️ Funcionalidades

- **Navegação Inteligente:** Navbar fixa com efeito *backdrop blur* (desfoque de fundo) e menu mobile responsivo animado.
- **Painel de Clientes (Dashboard):** Cards de métricas com indicadores (Total de Clientes, Contas Ativas, Taxa de Retenção) e tabela com ações de gerenciamento (Editar e Excluir).
- **Fluxos de Cadastro e Login:** Formulários estilizados com tratamento nativo de inputs, foco visual ativo e botões com efeitos de transição.
- **Seção Institucional Dinâmica:** Grid detalhando a Missão, Visão e Valores da plataforma, além do carrossel da equipe técnica com renderização baseada nas iniciais do membro caso a imagem falhe.

## 💡 Diferenciais Técnicos

- **Arquitetura Baseada em Componentes:** Reaproveitamento total de estruturas como a Navbar e o Footer com atualização automática de ano via JS.
- **Tailwind v4 Engine:** Uso otimizado da nova especificação de estilização baseada na diretiva `@import "tailwindcss"`.
- **Tratamento de Estado Robusto:** Controle refinado de menus móveis (`useState`) e dicionários de erro para manipulação dinâmica de imagens quebradas.
- **Acessibilidade e Semântica:** Uso correto de tags estruturais e suporte a transbordamento horizontal seguro para visualização de tabelas em telas pequenas.

## 📂 Estrutura de Pastas

```text
src/
├── assets/
│   └── [Imagens da Equipe].webp
├── components/
│   ├── footer/
│   │   └── footer.tsx
│   └── navbar/
│       └── navbar.tsx
├── cadastro/
│   └── cadastro.tsx
├── home/
│   └── home.tsx
├── login/
│   └── login.tsx
├── produtos/
│   └── produto.tsx
├── sobre/
│   └── sobre.tsx
├── index.css
├── main.tsx
└── App.tsx
