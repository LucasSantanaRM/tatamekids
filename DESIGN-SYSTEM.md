# Tatame Kids: Design System "Faixa & Tatame"

O visual vem do produto: o azul-marinho do tatame, o amarelo da faixa de grau e a grade das placas de EVA. É a mesma paleta dos PDFs (`entregaveis-gpt/tatame_kids_pdf.py`), então a LP e o produto parecem uma coisa só.

Os tokens e componentes estão em `src/styles.css`, e o componente `Belt` está em `src/main.jsx`.

---

## 1. Tokens

### Cor
| Token | Valor | Uso |
|---|---|---|
| `--tk-navy` | `#0B2559` | cor principal: hero, faixas escuras, texto, bordas e sombras |
| `--tk-navy-deep` | `#071A40` | rodapé e fundo da garantia |
| `--tk-blue` | `#1D4ED8` | links, ícones e destaques secundários |
| `--tk-blue-soft` | `#DCE7FB` | fundo de cards e ícones |
| `--tk-yellow` | `#F5B800` | **ação**: CTA, destaque do título, preço e ponta da faixa |
| `--tk-yellow-soft` | `#FFF4CC` | fundo de selos e avisos |
| `--tk-orange` | `#F97316` | urgência pontual (tags pequenas, como `.mini-orange`) |
| `--tk-success` / `-soft` | `#16A34A` / `#E6F6EC` | check, "grátis", garantia |
| `--tk-paper` | `#F4F7FC` | fundo claro das seções (um papel azulado, não bege) |
| `--tk-muted` | `#46557A` | texto secundário |
| `--tk-line` | `#C7D4F0` | divisórias |

**Regra de ouro:** amarelo = clique. Ele não é usado como fundo decorativo de seções inteiras.

### Tipografia
| Papel | Fonte | Detalhes |
|---|---|---|
| Display (h1, h2, preço, números) | **Archivo**, largura condensada (`font-stretch` 62–75%), peso 800–900 | caixa alta, `letter-spacing` levemente negativo |
| Texto | **Plus Jakarta Sans**, 500–800 | corpo de 1rem a 1.15rem, `line-height` 1.55 |

Escala do h1 do hero: `clamp(2.9rem, 6vw, 4.9rem)` no desktop (4 linhas) e 2.3rem no celular (5 linhas).

### Forma
| Token | Valor |
|---|---|
| `--tk-radius-sm / --tk-radius / --tk-radius-lg` | 8 / 14 / 22px |
| `--tk-border` | `2px solid navy` |
| `--tk-shadow` | `5px 5px 0 navy` (sombra dura, sem desfoque) |
| `--tk-shadow-sm` | `3px 3px 0 navy` |
| `--tk-shadow-yellow` | `6px 6px 0 yellow` (sombra para cards sobre fundo escuro) |
| `--tk-mat-grid` | grade de 96px com linhas brancas a 5%, que imita as placas do tatame |
| `--tk-ease` | `cubic-bezier(.2,.8,.2,1)` |

> `--tk-mat-grid` é uma lista de gradientes: use `background-color` + `background-image` separados. O atalho `background: var(--tk-navy) var(--tk-mat-grid)` quebra.

---

## 2. Componentes

### CTA (`.cta`)
- Fundo amarelo, texto navy, Archivo condensada em caixa alta, borda de 2px navy, sombra dura navy e uma seta "→" ao final.
- **Hover:** sobe 2px e a sombra cresce. **Active:** afunda e a sombra some (efeito de botão físico).
- Sobre fundo escuro: borda amarela e sombra preta.
- Um CTA por bloco. O texto do botão é uma ação ("QUERO O TATAME KIDS").

### Faixa (`<Belt>` / `.belt`), o elemento assinatura
Uma etiqueta em formato de faixa de jiu-jitsu, com a ponta amarela e 3 listras de grau. Ela vem antes do h2 de cada seção como chamada curta.
```jsx
<Belt>O que vem dentro</Belt>
<h2>...</h2>
```
- Use `.belt-on-dark` em fundo navy.
- Texto de 2 a 4 palavras, em caixa alta. Não use como botão.

### Card (`.benefit-card`, `.bonus-card`, `.check-card`)
Fundo branco, `--tk-border`, `--tk-radius` e `--tk-shadow`. O ícone fica num quadrado `--tk-blue-soft`. Sobre fundo escuro, o card usa `--tk-shadow-yellow`.

### Plano (`.plan`, `.plan-featured`)
- O plano em destaque recebe o selo amarelo inclinado "⚡ MAIS VENDIDO" (`.best`) e o preço em Archivo condensada.
- O preço de âncora vem riscado em `--tk-muted`.

### Passos (`.steps` / `.step`)
A numeração é automática (contador CSS), num quadrado amarelo com borda navy encaixado no canto do card. No celular, os passos empilham.

### FAQ (`.faq-item`)
Cada pergunta fica numa caixa com borda navy. A seta fica num círculo amarelo e gira 180° ao abrir. O foco do teclado aparece com um contorno azul.

### Selo do hero (`.pill`)
Uma cápsula translúcida sobre o navy. É `inline-block`: não troque por `flex`, porque o flex apaga os espaços entre o texto e o `<span>`.

### Utilitários
- `.hl`: destaque amarelo dentro de um título.
- `.nowrap`: impede a quebra de "jiu-jitsu" no hífen.

---

## 3. Ritmo das seções
1. **Hero:** navy + grade de tatame, com o título em caixa alta e o destaque amarelo.
2. **Seções de conteúdo:** alternam entre `--tk-paper` e branco.
3. **Seções de virada** (bônus, preço, garantia): navy, com cards de sombra amarela.
4. Toda seção abre com `<Belt>` → h2 → conteúdo → CTA (quando há CTA).

---

## 4. Faça / não faça
| ✅ Faça | ❌ Não faça |
|---|---|
| Use sombra dura (offset, sem blur) em tudo que é clicável ou é card | Misturar sombra difusa com sombra dura |
| Reserve o amarelo para a ação e o destaque | Pintar seções inteiras de amarelo |
| Use as cores de faixa infantil (branca, cinza, amarela, laranja, verde) nas ilustrações | Mostrar faixa azul ou acima (o produto é kids) |
| Use Archivo condensada só em títulos e números | Usar Archivo em parágrafos |
| Respeite `prefers-reduced-motion` (já tratado) | Adicionar animações em loop |

---

## 5. Inspiração × o que é nosso
A referência foi a **linguagem** de mestre-mirim.vercel.app: tipografia condensada pesada, bordas grossas, sombras duras e faixas de seção contrastantes. Nada da paleta ou dos elementos dela foi copiado:

| Referência | Tatame Kids |
|---|---|
| Fundo off-white `#FAFAF7` + preto `#111` | Papel azulado `#F4F7FC` + navy `#0B2559` |
| Vermelho `#E11D2A` como acento | Amarelo de faixa `#F5B800` |
| CTA verde | CTA amarelo com seta |
| Anton + Inter | Archivo condensada + Plus Jakarta Sans |
| Chamadas em letra de marcador (Permanent Marker) | Etiqueta em formato de faixa (`Belt`) |
| Faixas pretas lisas | Navy com a textura de placas do tatame |
