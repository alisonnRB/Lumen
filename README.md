<div align="center">

# 📸 Lumen Photography

**Site-portfólio de um estúdio de fotografia: galeria por categorias, vídeo sob demanda e uma identidade visual elegante que converte visitantes em clientes.**

[![Demo](https://img.shields.io/badge/demo-online-2ea44f?style=for-the-badge&logo=vercel)](https://lumen-rho.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

**[🔗 Ver o site no ar](https://lumen-rho.vercel.app/)**

</div>

---

## 🎯 Propósito

Para quem vive de fotografia, o site é o cartão de visitas: o cliente decide em poucos segundos se o estilo combina com o que procura. A **Lumen** é o portfólio de duas irmãs fotógrafas e foi criada para apresentar o trabalho delas (ensaios de modelo, books e fotos de produto), contar a história do estúdio e levar o visitante até o contato.

O desafio foi equilibrar impacto visual (muitas imagens e vídeo) com carregamento rápido no celular.

## ✨ Funcionalidades

- **Hero** com a chamada "Veja o melhor de você".
- **Sobre nós** com a missão e a experiência das fotógrafas.
- **Portfólio** com categorias Model, Book e Product, incluindo um vídeo de ensaio.
- **Chamada para ação** e **área de contato**.
- Layout responsivo do celular ao desktop.

## 💡 Destaques técnicos

- **Vídeo carregado só quando aparece na tela**: com `IntersectionObserver` (`react-intersection-observer`) e `preload="none"`, o vídeo não pesa no primeiro carregamento e pausa ao sair da tela.
- **Respeita `prefers-reduced-motion`**: quem pede menos movimento no sistema vê a miniatura em vez do vídeo em loop.
- **Imagens otimizadas** com `next/image` e `sharp` (formatos modernos, tamanhos responsivos e lazy loading).
- **Tipografia fluida** com `clamp()`, sem breakpoints para cada tamanho de tela.
- **Acessibilidade**: textos alternativos e `aria-label` descritivo no vídeo.
- **Docker** com build multi-stage de produção.

## 🛠️ Stack

| Camada | Tecnologias |
|---|---|
| Front-end | Next.js 16 (Pages Router), React 19 |
| Estilo | Tailwind CSS 4 |
| Performance | `next/image`, `sharp`, `react-intersection-observer` |
| Infra | Docker, Docker Compose, Vercel |

## 🚀 Como executar

### Com Docker

```bash
docker compose up -d --build   # http://localhost:3000
docker compose down            # parar
```

Para usar outra porta: `PORT=8080 docker compose up -d --build`.

### Sem Docker (Node.js 20.9+, versão recomendada no `.nvmrc`)

```bash
git clone https://github.com/alisonnRB/Lumen.git
cd Lumen
npm install
npm run dev   # http://localhost:3000
```

## 📁 Estrutura

```
Lumen/
├── public/             # Favicon e vídeo
├── src/
│   ├── assets/         # Imagens e ícones
│   ├── components/     # Seções da landing page (hero, sobre, portfólio, contato…)
│   ├── pages/          # Pages Router do Next.js
│   └── styles/         # Tema do Tailwind e estilos globais
├── Dockerfile          # Build multi-stage de produção
└── compose.yaml
```

## 🗺️ Próximos passos

- Galeria conectada a um CMS, para as fotógrafas atualizarem as fotos sozinhas.
- Formulário de contato funcional (EmailJS ou API própria).
- Animações de entrada nas seções.
- Melhorias de SEO (metadados por seção e dados estruturados).

## 👤 Autor

Desenvolvido por **Álison De Rozado Batista**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alisonrbatista/)
[![Portfólio](https://img.shields.io/badge/Portf%C3%B3lio-111111?style=flat-square&logo=vercel&logoColor=white)](https://new-portifolio-iota.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/alisonnRB)
