# Capybara Digital

<p align="center">
  <strong>A vitrine digital da Capybara Holding, uma softhouse focada em criar soluções sob medida para negócios.</strong>
  <br>
  Apresentação de serviços, projetos, portfólios e soluções digitais,
  <br>
  com atendimento comercial direto pelo WhatsApp.
  <br><br>
  <a href="https://capybara-holding-vih-santos-projects.vercel.app" target="_blank" rel="noopener noreferrer">
    <strong>Acessar o site</strong>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%2018-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
</p>

---

## Sobre o projeto

**Capybara Digital** é a presença comercial e vitrine de soluções da **Capybara Holding**, uma empresa de desenvolvimento de software (softhouse).

O site apresenta os serviços e projetos da empresa e funciona como ponto de contato para clientes interessados em criar ou modernizar sua presença digital. A proposta é aproximar empresas e profissionais de soluções bem planejadas, com design, tecnologia e desenvolvimento sob medida.

Este repositório também contém as áreas privadas de administração e de clientes, que dão suporte à operação da empresa. Essas áreas são distintas da vitrine pública e dependem da configuração dos serviços de dados e autenticação.

## Soluções apresentadas

- **Sites institucionais:** presença digital profissional, responsiva e orientada à conversão.
- **Portfólios profissionais:** experiências personalizadas para apresentar trabalhos, serviços e projetos.
- **Sistemas e CRMs sob medida:** ferramentas para organizar processos e automatizar rotinas de negócio.
- **Templates e soluções digitais:** bases modernas que podem ser adaptadas à identidade e às necessidades de cada cliente.
- **Projetos e cases:** demonstrações de trabalhos e soluções desenvolvidas pela Capybara Holding.

O contato comercial e a solicitação de orçamento são direcionados ao WhatsApp da empresa.

## Áreas da plataforma

| Área | Finalidade |
|---|---|
| Site público | Apresentar a empresa, seus serviços, projetos e canais de contato. |
| Administração | Apoiar a gestão interna de clientes, projetos, contratos, orçamentos, pagamentos e outras rotinas. |
| Área do cliente | Disponibilizar uma área privada para acompanhamento e relacionamento com clientes. |

As rotas privadas exigem autenticação e configuração do Supabase. Quando essa configuração não está disponível, o site público continua funcionando e as áreas privadas exibem uma mensagem de indisponibilidade.

## Tecnologias

| Tecnologia | Utilização |
|---|---|
| **React 18** | Construção da interface |
| **TypeScript** | Tipagem estática |
| **Vite** | Desenvolvimento e build |
| **Tailwind CSS v4** | Estilização |
| **Supabase** | Banco de dados e autenticação das áreas privadas |
| **Prisma** | ORM e camada de acesso a dados |
| **Radix UI** | Componentes acessíveis |
| **React Router** | Navegação e rotas |
| **Zustand** | Gerenciamento de estado |
| **Recharts** | Gráficos e indicadores |
| **React PDF** | Geração de documentos PDF |
| **React Helmet Async** | Metadados por página |
| **Sonner** | Notificações |
| **hCaptcha** | Proteção de formulários |

## Executar localmente

Pré-requisitos: Node.js e npm.

```bash
git clone https://github.com/Capybara-Holding-S-A/CapybaraHolding.git
cd CapybaraHolding
npm install
npm run dev
```

Para validar o projeto e gerar a versão de produção:

```bash
npm run lint
npm run build
npm run preview
```

### Configuração das áreas privadas

O site público pode ser executado sem credenciais do Supabase. Para habilitar autenticação, administração e área do cliente, configure as variáveis de ambiente do Supabase utilizadas pelo projeto no ambiente local ou na plataforma de deploy.

Não inclua chaves privadas ou segredos no repositório.

## Estrutura do projeto

```text
src/
├── components/   # Componentes compartilhados e layouts
├── lib/          # Configurações, serviços e estado
├── pages/
│   ├── admin/    # Área administrativa
│   ├── client/   # Área do cliente
│   ├── legal/    # Páginas legais
│   ├── public/   # Páginas públicas de autenticação
│   └── services/ # Páginas de serviços e soluções
└── App.tsx       # Rotas e composição principal
```

## Empresa

Desenvolvido e mantido pela **[Capybara Holding](https://capybaraholding.com.br)**.

**Capybara Digital** é o nome da plataforma/vitrine digital; Capybara Holding é a empresa responsável pelo projeto.
