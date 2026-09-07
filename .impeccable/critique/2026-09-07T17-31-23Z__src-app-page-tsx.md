---
target: homepage src/app/page.tsx
total_score: 24
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 5
timestamp: 2026-09-07T17-31-23Z
slug: src-app-page-tsx
---
# Critique: DocFlex Angola Homepage (src/app/page.tsx)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Form tem estados sending/sent/error; sem progresso no deep-link WhatsApp |
| 2 | Match System / Real World | 4 | Língua local, Multicaixa Express, WhatsApp-first — excepcional |
| 3 | User Control and Freedom | 2 | Splash 1.5s sem skip; sem back-to-top |
| 4 | Consistency and Standards | 3 | Tokens fortes; leaks: preto puro #000 no botão, gradientes inline |
| 5 | Error Prevention | 3 | Form requerido; sem validação inline |
| 6 | Recognition Rather Than Recall | 3 | Padrões familiares; label CTA não exacto ao alvo |
| 7 | Flexibility and Efficiency | n/a | Single-page persuasão, um CTA primário |
| 8 | Aesthetic and Minimalist | 3 | Espectáculo único bem executado; grids 6-cards repetidos |
| 9 | Error Recovery | 2 | String genérica no form; sem feedback no wa.me falhado |
| 10 | Help and Documentation | n/a | Superfície de persuasão single-page |
| **Total** | | **24/32** | **Good** (75%) |

## Design Specificity Verdict

**LLM assessment:** Fortemente ancorado neste produto. Multicaixa Express é diferencial de 1ª classe em 4 lugares; WhatsApp é canal primário (hero, navbar, contacto, diferenciais); problemas locais nomeados (conectividade limitada); produtos locais com URLs reais; NIF/sede/código de país correctos. Uma SaaS genérica não poderia usar isto inalterado (8/10). Resíduo genérico: hero copy e grids de cards poderiam servir outra empresa tech — salvo pelas menções locais.

**Deterministic scan:** detector exit 0 (limpo a nível bloqueante), 1 advisory: `design-system-color` — `#000000` em liquid-metal-button.tsx:249. Assessment B confirmou também hex `#202020` (linha 249) e gradiente inline `#0F3D73…#1D6FD9…#C7CDD6…#0A0A0B` em liquid-metal-hero.tsx:85.

**Visual overlays:** não aplicado (sem browser injection nesta execução).

## Overall Impression

Página institucional fortemente enraizada em Angola, com disciplina de sistema rara (tokens, mono-mínimo, espectáculo único). Os eixos de melhoria dominantes: clareza de intenção de conversão (CTAs idênticos), tranquilidade no momento de contacto de alta-stakes, correctness de reduced-motion/splash, e paridade mobile do espectáculo.

## What's Working

1. **Sistema de espectáculo único executado fielmente** — DESIGN.md está vivo no código; raro num projecto shadcn custom.
2. **Grounding angolano excepcional** — Multicaixa + WhatsApp-first + mobile-first com consciência de conectividade.
3. **Execução de desktop forte** — hierarquia, cards de vidro, ritmo py-24, prefers-reduced-motion quase em todo o lado.

## Priority Issues

- **[P1] CTA primário/secundário indistinguíveis no hero**: ambos renderizam o mesmo LiquidMetalButton (mesmo size, pílula, shader) (liquid-metal-hero.tsx:157-169). Falha hierarquia e conversão. Fix: superfície brand-blue cheia no primário, espectáculo só no primário. → `bolder`/`harden`
- **[P1] Sem tranquilidade/expectativa no momento de conversão**: contacto oferece 4 canais + form, zero trust layer (tempo de resposta, proof, processo). Jordan/Riley abandonam. Fix: trust strip + "Como funciona" 3 passos. → `clarify`/`distill`
- **[P1] Splash não-skippable + viola reduced-motion**: splash-screen.tsx:15-19 força 1.5s; branch reduced-motion ainda anima opacity (:27-38). Penaliza repetidores + acessibilidade. Fix: skip em revisit (sessionStorage), dismissible, gating total. → `onboard`/`quieter`
- **[P2] Contacto sobrecarrega com 4 caminhos paralelos**: contact-section.tsx:179-209 (form + WhatsApp + phone + email). Hick's Law no momento da decisão. Fix: WhatsApp como primário singular. → `distill`
- **[P2] Botforge morto (`href="#"`) e proof fina**: products-section.tsx:22, footer.tsx:6; portfólio só 3 projectos sem stats/testemunhos. Riley stress-test falha. → `harden`/`distill`
- **[P2] ShaderMount destroy()≠dispose() — bug latente confirmado**: liquid-metal-button.tsx:81-83,112-115; só `dispose` existe (shader-mount.d.ts:105). Leak de WebGL. → `harden`
- **[P2] Contrast silver/60 & /40 falha em footer**: footer.tsx:53,56,133,137 (~3.4:1 e ~2.3:1 em bg-ink, WCAG 1.4.3). → `clarify`
- **[P2] Focus removido no LiquidMetalButton**: outline:none sem focus-visible (WCAG 2.4.7). → `harden`

## Persona Red Flags

- **Jordan (first-timer):** splash forçado; CTAs idênticos no hero; sem tempo de resposta no contacto.
- **Riley (stress tester):** portfólio 3 itens sem proof; Botforge `#` morto; erro genérico em falha de API; reduced-motion quebrado no splash.
- **Casey (mobile):** shader e botões liquid metal desligados <768px; inputs bg-white/50 sobre card bg-white/70 (contraste baixo); WhatsApp só no menu mobile.

## Minor Observations

- serviços e diferenciais são grids de 6-cards quase idênticos (monotonia).
- `group-hover:translate-x-0.5` sem classe `group` no `<a>` do portfólio (CSS morto, portfolio-section.tsx:149).
- `role="heading" aria-level={1}` redundante num `<h1>` nativo; splash `<p>` lê como heading antes do h1.
- `text-green-600`/`text-red-600` no form não são tokens.
- Preto puro #000 viola "nunca preto puro" do DESIGN.md (botão e device frames).

## Questions to Consider

1. Desligaste o shader no mobile (o mercado majoritário) — vendes a Angola um espectáculo que só se mostra a quem tem desktop?
2. O contacto é a superfície de maior conversão, mas oferece 4 rotas e não explica nenhuma — qual é o real primeiro passo ideal de um SME em Benguela?
3. Com só 3 projectos e zero dados de resultado, a confiança do site é puramente tonal ou verificável?
