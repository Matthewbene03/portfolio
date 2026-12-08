/**
 * Breakpoints e helpers de media queries centralizados do portfólio.
 * Mantém a estratégia desktop-first para preservar o layout original em telas grandes
 * e adaptar gradualmente notebooks, tablets e celulares sem duplicar valores mágicos.
 */
export const breakpoints = {
  xs: 360,   // Celulares pequenos (ex.: 320px)
  sm: 480,   // Celulares médios e grandes (ex.: 390px, 430px)
  md: 767,   // Transição para mobile e mudança do Header para menu Drawer
  lg: 991,   // Tablets em retrato (ex.: 768px) — empilhamento de colunas
  xl: 1279,  // Notebooks compactos e tablets em paisagem (ex.: 1024px–1279px)
};

export const media = {
  xs: `@media (max-width: ${breakpoints.xs}px)`,
  sm: `@media (max-width: ${breakpoints.sm}px)`,
  md: `@media (max-width: ${breakpoints.md}px)`,
  lg: `@media (max-width: ${breakpoints.lg}px)`,
  xl: `@media (max-width: ${breakpoints.xl}px)`,
};

/**
 * Espaçamento horizontal padrão das seções e barras (Header/Footer),
 * garantindo alinhamento consistente e respiro adequado em cada faixa de tela.
 */
export const sectionHorizontalPadding = {
  desktop: "clamp(24px, 10.42vw, 150px)",
  tablet: "clamp(24px, 5vw, 48px)",
  mobile: "20px",
  smallMobile: "16px",
};
