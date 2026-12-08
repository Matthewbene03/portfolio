import { useEffect, useState } from "react";

function resolveSlidesCount(breakpointsList, defaultSlides) {
  if (typeof window === "undefined") {
    return defaultSlides;
  }

  const width = window.innerWidth;
  for (const rule of breakpointsList) {
    if (width <= rule.maxWidth) {
      return rule.slides;
    }
  }
  return defaultSlides;
}

/**
 * Hook responsivo para calcular slidesToShow com base na largura atual da janela.
 * Substitui a prop `responsive` do Carrossel do Ant Design/react-slick, garantindo
 * recálculo determinístico no carregamento inicial e em redimensionamentos de tela.
 *
 * @param {Array<{ maxWidth: number, slides: number }>} breakpointsList Lista ordenada do menor maxWidth para o maior
 * @param {number} defaultSlides Quantidade padrão de slides para telas maiores que todos os breakpoints
 * @returns {number} Quantidade de slides visíveis para a largura atual
 */
export function useResponsiveSlides(breakpointsList, defaultSlides) {
  const [slidesToShow, setSlidesToShow] = useState(() =>
    resolveSlidesCount(breakpointsList, defaultSlides)
  );

  useEffect(() => {
    const handleResize = () => {
      const nextCount = resolveSlidesCount(breakpointsList, defaultSlides);
      setSlidesToShow((prev) => (prev === nextCount ? prev : nextCount));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpointsList, defaultSlides]);

  return slidesToShow;
}
