# Portfólio — Matheus Benevenuto

Portfólio pessoal desenvolvido em React para apresentação profissional, formação acadêmica, tecnologias utilizadas, projetos em destaque e canais de contato.

## Tecnologias utilizadas

- **React** (`^19.2.7`) e **React DOM** (`^19.2.7`)
- **Vite** (`^8.1.1`) com `@vitejs/plugin-react`
- **Ant Design** (`^6.5.1`) e `@ant-design/icons` (`^6.3.2`)
- **Styled Components** (`^6.4.3`)
- **React Icons** (`^5.7.0`)
- **React Router DOM** (`^7.18.1`)
- **Oxlint** (`^1.71.0`) para análise estática

## Estrutura do projeto

```text
src/
├── assets/         # Imagens dos projetos
├── components/     # Header, Footer, SectionTitle, CardSobre, CardTecnologias, CardProjetos
├── config/         # Paleta de cores e configurações de tema (antdTheme, appTheme, breakpoints)
├── data/           # Conteúdo estruturado das seções, cards e contatos
├── hooks/          # Hook useResponsiveSlides para adaptação dos carrosséis
├── img/            # Imagens de apoio e layouts de referência
├── sections/       # Seções principais (Home, Sobre, Tecnologias, Projetos, Contato)
└── styles/         # Estilos globais (GlobalStyles)
```

## Scripts disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção
npm run build

# Pré-visualizar build de produção localmente
npm run preview

# Executar linter (Oxlint)
npm run lint
```

## Responsividade implementada

O projeto utiliza estratégia *desktop-first* com tokens centralizados em `src/config/theme/breakpoints.js` e o hook `src/hooks/useResponsiveSlides.js`, garantindo adaptação em desktops, notebooks, tablets e celulares sem rolagem horizontal:

- **Breakpoints:**
  - `xl` (`<= 1279px`): ajuste de proporções de colunas em notebooks compactos e redução gradual dos slides dos carrosséis.
  - `lg` (`<= 991px`): empilhamento vertical das seções `Home`, `Sobre`, `Contato` e do `Footer` para tablets em retrato (ex.: `768×1024`), além de ajuste das setas do carrossel de projetos para dentro da área útil.
  - `md` (`<= 767px`): substituição da barra de navegação inline pelo menu lateral responsivo (`Drawer`) no `Header`, compactação de altura/paddings e exibição de 1 card por vez no carrossel de projetos.
  - `sm` (`<= 480px`): adaptação da grade de contatos para 2 colunas, ajuste de espaçamento lateral e redimensionamento de imagens/cards.
  - `xs` (`<= 360px`): ajuste fino de botões e carrossel de tecnologias (3 ícones visíveis) para celulares pequenos (ex.: `320×568`).
- **Carrosséis adaptativos (`useResponsiveSlides`):**
  - `CardSobre`: `3` cards (> 1279px), `2` cards (<= 1279px) e `1` card (<= 600px).
  - `CardTecnologias`: `10` ícones (> 1279px), `8` (<= 1279px), `6` (<= 991px), `5` (<= 767px), `4` (<= 480px) e `3` (<= 360px).
  - `CardProjetos`: `3` cards (> 1279px), `2` (<= 1279px) e `1` (<= 767px).
- **Tipografia e espaçamentos fluidos:** uso de `clamp()` em títulos, descrições e paddings horizontais, além de `scroll-padding-top` global para compensar o `Header` fixo na navegação por âncoras.
