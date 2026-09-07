---
name: DocFlex Angola — Site Institucional
description: Site institucional técnico-corporativo com hero líquido-assinatura, construído para o mercado angolano.
colors:
  ink: "#0A0A0B"
  paper: "#F5F5F3"
  brand-blue: "#1D6FD9"
  brand-blue-deep: "#0F3D73"
  accent-blue: "#4FA3F7"
  silver: "#C7CDD6"
  surface: "#FFFFFF"
  muted: "#E8EAEF"
  muted-foreground: "#525252"
  border-token: "#D1D5DB"
  destructive: "#DC2626"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontWeight: 700
  body:
    fontFamily: "Inter, sans-serif"
    fontWeight: 400
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontWeight: 400
rounded:
  sm: "8px"
  lg: "16px"
  xl: "20px"
  full: "9999px"
spacing:
  section-v: "96px"
  container-x: "24px"
components:
  button-primary:
    backgroundColor: "{colors.brand-blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  button-brand:
    backgroundColor: "transparent"
    textColor: "{colors.brand-blue}"
    rounded: "{rounded.sm}"
  card-glass:
    backgroundColor: "{colors.surface} / 70%"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
---

# Design System: DocFlex Angola — Site Institucional

## Overview

**Creative North Star: "O Espectáculo Único"**

O site institucional da DocFlex Angola existe para uma única convicção: **um momento de espectáculo por página, nada mais**. O hero em liquid metal é esse momento — uma superfície fluida, prateada e azul que sugere tecnologia líquida em movimento. Tudo o resto da página é deliberadamente disciplinado, limpo e sério: fundos off-white, cards de vidro, tipografia geométrica com presença e muito respiro vertical. A estética é a de uma empresa angolana de tecnologia que leva o trabalho a sério — confiante, directa, precisa, sem gírias de startup, sem ruído decorativo.

O logótipo — um documento preto de contorno com uma seta azul curva — é a origem cromática: quase-preto para texto e shader, azul electrico da marca para acções e destaques, azul profundo para fundos escuros do shader, prateado para reflexos e detalhes subtis, e um off-white "papel" que ancora todas as secções institucionais.

**Key Characteristics:**
- Um único momento de espectáculo (hero liquid metal); todo o resto é cálculo sereno
- Tom técnico-corporativo sério, sem tom "startup descontraída"
- Vidro: cards com `backdrop-blur`, transparência branca, bordas subtis
- Respiro vertical generoso (py-24), conteúdo nunca comprimido
- Mobile-first — o telemóvel é o dispositivo mais usado em Angola
- Prateado + azul sobre quase-preto no hero; papel + preto + azul fora dele

## Colors

A paleta deriva do logótipo e divide o site em dois mundos: o escuro/prateado do hero e o claro/limpo das secções institucionais.

### Primary
- **Azul da Marca** (#1D6FD9): O azul principal. Acções primárias, ícones de serviço, links, ring de foco, o azul da seta do logótipo. É a cor da confiança e da acção.

### Secondary
- **Azul Claro** (#4FA3F7): Só para hover states, destaques subtis e o reflexo "accent" do sistema. Nunca para texto de corpo.
- **Azul Profundo** (#0F3D73): Fundo escuro do shader e áreas que pedem profundidade azulada.

### Neutral
- **Quase-Preto "Tinta"** (#0A0A0B): Texto principal, base do shader, rodapé escuro. Nunca preto puro.
- **Papel** (#F5F5F3): Fundo off-white de todas as secções fora do hero — quente, não gelo.
- **Prateado** (#C7CDD6): Reflexos do shader, texto de rodapé sobre fundo escuro, detalhes subtis.
- **Superfície** (#FFFFFF): Cards, formulários, superfícies elevadas.
- **Cinza Neutro** (#525252): Texto secundário/muted sobre fundo claro.
- **Borda** (#D1D5DB): Bordas e separadores.

### Named Rules
**A Regra do Espectáculo Único.** O liquid metal é o único momento de espectáculo da página. Nenhuma outra secção deve competir com ele — nada de gradientes vivos, cores saturadas ou efeitos chamativos fora do hero.

**A Regra do Quase-Preto.** Nunca uses preto puro (#000). O tom mais escuro é o `ink` (#0A0A0B) — mantém a cor derivada do logótipo e evita telas "mortas".

**A Regra do Prateado Sobre Escuro.** Sobre fundos escuros, texto low-importance usa `silver` com opacidade (ex.: 60%); nunca uses cinza neutro claro que pareça branco sujo.

## Typography

**Display Font:** Space Grotesk (weights 600/700)
**Body Font:** Inter (weights 400/500)
**Label/Mono Font:** IBM Plex Mono (weights 400/500)

**Character:** Uma sans-serif geométrica de presença (Space Grotesk) lidera os títulos com autoridade técnica; Inter cuida do corpo com alta legibilidade; IBM Plex Mono surge apenas como detalhe utilitário — NIF, badges, labels técnicos, dados legais. Mono nunca para títulos.

### Hierarchy
- **Display** (700, `text-5xl` → `text-8xl`, leading-tight tracking-tight): Apenas o H1 do hero. Massivo, branco sobre shader.
- **Headline** (700, `text-3xl sm:text-4xl`, tracking-tight): Títulos de secção. Centro, sobre papel.
- **Title** (700, `text-xl` → `text-2xl`): Títulos de card/sub-secção.
- **Body** (400, `text-base` → `text-lg`, leading-relaxed, máx. ~65ch): Copy explicativa das secções.
- **Label** (400, `text-xs text-sm`, `font-mono`): Badges, NIF, dados técnicos, timestamps.

### Named Rules
**A Regra Mono-Mínimo.** IBM Plex Mono só para detalhes técnicos/legais (NIF, badges, labels de dados). Nunca para títulos, parágrafos ou nav.

**A Regra do Tracking Apertado.** Títulos grandes usam tracking-tight; corpo nunca é reduzido abaixo do normal.

## Layout

O hero é full-bleed edge-to-edge. Todas as secções abaixo usam o container `max-w-7xl mx-auto px-6 lg:px-8` e padding vertical generoso (`py-24`) para criar ritmo respiratório — o conteúdo nunca é comprimido contra os limites.

- **Grid desktop**: 12 colunas expresso em grids utilitários (`sm:grid-cols-2`, `lg:grid-cols-3`, `md:grid-cols-2`), single column em mobile.
- **Secções**: fundo `paper` com gradiente subtil `via-primary/[0.03]` — um leve respiro azulado que liga as secções sem competir.
- **Centro de gravidade**: títulos e copy centrados em todas as secções institucionais (max-w-2xl mx-auto).
- **Ritmo**: `space-y-*` generoso dentro dos blocos; `gap-8` a `gap-12` entre cards.
- **Breakpoints**: 360px mobile-first até 1440px+ desktop.

## Elevation & Depth

O sistema é híbrido: **profundidade por camadas tonais e vidro, não por sombras pesadas**. O hero usa o shader líquido como profundidade viva. Fora dele, os cards são "vidro": `bg-white/70 backdrop-blur-md border-white/20` — superfícies levemente translúcidas que flutuam sobre o papel.

### Shadow Vocabulary
- **Card em repouso** (`shadow-lg`): Cards e blocos de conteúdo — sombra suave e difusa para separar do papel.
- **Card em hover** (`hover:shadow-xl`): Elevação resposta — um degrau a mais de profundidade no hover.
- **Card do hero** (`shadow-2xl`): Só o card de features dentro do hero, sobre o shader.

### Named Rules
**A Regra do Vidro Sereno.** Fora do hero, a profundidade vem de transparência + blur + borda subtil, nunca de sombras duplas ou brilhos. O vidro mantém o fundo papel visível através de si.

## Shapes

O vocabulário de formas é **gentil e consistente**: cantos arredondados em duas escalas — `rounded-lg` (8px) para botões/inputs, `rounded-2xl` (16px) para cards e blocos, `rounded-4xl`/`rounded-full` para badges e botões-herói (pílula completa, 100px no botão liquid metal).

- Cards, ícones de serviço, blocos de conteúdo: `rounded-2xl`.
- Botões do sistema: `rounded-lg`.
- Badges e botão liquid metal: pílula (`rounded-full`).
- Ícones dentro de quadrados `rounded-lg`/`rounded-2xl` com fundo `bg-primary/10`.

## Components

### Buttons
- **Shape:** `rounded-lg` (8px), exceto o botão liquid metal em pílula completa (100px radius).
- **Primary:** `bg-primary text-primary-foreground` — azul da marca, texto branco, hover com opacidade 80%. É a acção dominante.
- **Brand (variante DocFlex):** transparente com borda `brand-blue/30`, texto azul da marca; hover escurece a borda e adiciona brilho subtil. Usada para CTAs secundários e links de produto.
- **LiquidMetalButton:** botão hero — camadas 3D empilhadas (texto z=20, sombra interna z=10, shader z=0), texto com gradiente branco→prateado, ripple no click, pílula. Só no hero; nunca fora dele.

### Badges
- **Style:** `rounded-4xl` (pílula), `rounded-full`, `font-mono`, `text-xs`.
- **Over hero:** `bg-white/10 text-white border-white/20 backdrop-blur-sm`.
- **Default:** `bg-secondary text-secondary-foreground`.

### Cards / Containers
- **Corner Style:** `rounded-2xl` (16px).
- **Background:** `bg-white/70 backdrop-blur-md` (vidro) — em `Card` shadcn: `bg-card`.
- **Shadow Strategy:** `shadow-lg` repouso, `hover:shadow-xl` hover.
- **Border:** `border-white/20` (vidro) ou `ring-1 ring-foreground/10` (Card shadcn).
- **Internal Padding:** `p-6` a `p-8`.

### Inputs / Fields
- **Style:** `rounded-lg`, fundo `bg-white/50`, borda `border-white/30`, `backdrop-blur-sm`.
- **Focus:** `ring-2 ring-primary/50 border-primary` — anel azul visível com transição de cor.
- **Placeholder:** `placeholder:text-muted-foreground`.

### Navigation
- **Fixada no topo** (`fixed top-0 z-50`); transparente sobre o hero, `bg-paper/90 backdrop-blur-md border-b` após scroll (50px).
- **Links**: `text-sm font-medium`, hover `text-accent`; sobre hero branco, após scroll muted-foreground.
- **Botão WhatsApp** (desktop/mobile): borda brand-blue no light, `bg-white/10 border-white/20` sobre hero.
- **Mobile**: menu aberto com overlay `bg-paper/95 backdrop-blur-md`.

## Do's and Don'ts

### Do:
- **Do** reservar exatamente um momento de espectáculo (o hero liquid metal) e manter todas as outras secções sóbrias.
- **Do** usar os tokens da marca (`brand-blue`, `ink`, `paper`, `silver`) — nunca a paleta genérica do shadcn para superfícies principais.
- **Do** manter o mono (IBM Plex Mono) apenas para detalhes técnicos: NIF, badges, labels.
- **Do** dar respiro vertical generoso entre secções (`py-24`).
- **Do** usar vidro (`backdrop-blur-md`, `bg-white/70`, `border-white/20`) para superfícies sobre papel.

### Don't:
- **Don't** usar preto puro — o mais escuro é `ink` (#0A0A0B).
- **Don't** repetir o botão liquid metal fora do hero.
- **Don't** usar gradientes vivos, cores saturadas ou efeitos chamativos nas secções institucionais.
- **Don't** usar `text-silver/60` em fundo claro (contraste insuficiente).
- **Don't** usar Inter como fonte de títulos — display é sempre Space Grotesk.