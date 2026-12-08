//Arquivo de estilo para o CardProjetos

import styled from "styled-components";
import * as color from "../../config/color";
import { Carousel, Flex } from "antd";
import { media } from "../../config/theme/breakpoints";

export const CarouselContainer = styled.div`
    width: 100%;
    min-width: 0;
    padding: 35px 0px 44px;

    ${media.md} {
      padding: 20px 0px 36px;
    }
`;

export const CardItem = styled.div`
  box-sizing: border-box;
  min-width: 0;
  height: 100%;
`;

// Setas customizadas trazidas para dentro da área útil em tablets e celulares
// (evita corte fora da viewport que ocorria com left/right: -50px)
export const StyledCarousel = styled(Carousel)`
  width: 100%;
  
  .slick-track {
    display: flex;
  }

  .slick-slide {
    height: inherit;
  }

  .slick-slide > div {
    height: 100%;
  }

  ${CardItem} {
    height: 100%;
  }

  .slick-prev::after,
  .slick-next::after {
    display: none;
  }
  
  .slick-prev,
  .slick-next {
    width: 44px;
    height: 44px;

    display: flex !important;
    align-items: center;
    justify-content: center;

    background-color: rgba(8, 9, 9, 0.85);
    color: ${color.colorLink};
    border: 1px solid ${color.colorLink};
    border-radius: 50%;

    z-index: 2;
  }

  .slick-prev {
    left: -50px;
  }

  .slick-next {
    right: -50px;
  }

  .slick-prev:hover,
  .slick-next:hover {
    background-color: ${color.colorLink};
    color: ${color.CorCinzaEscuro};
  }

  .slick-dots {
    bottom: -25px;
  }

  ${media.lg} {
    padding: 0 42px;

    .slick-prev {
      left: 0px;
    }

    .slick-next {
      right: 0px;
    }
  }

  ${media.md} {
    padding: 0 36px;

    .slick-prev,
    .slick-next {
      width: 34px;
      height: 34px;
    }
  }
`

export const CardsGrid = styled(Flex)`
  width: 100%;
  min-width: 0;
  padding: 20px 0;

  & > ${CardItem} {
    flex: 1 1 calc((100% - 80px) / 3);
    max-width: calc((100% - 80px) / 3);
  }

  @media (max-width: 1000px) {
    & > ${CardItem} {
      flex-basis: calc((100% - 40px) / 2);
      max-width: calc((100% - 40px) / 2);
    }
  }

  @media (max-width: 650px) {
    & > ${CardItem} {
      flex-basis: 100%;
      max-width: 100%;
    }
  }
`;

// min-height + height: 100% evitam corte vertical de descrições mantendo cards alinhados na linha
export const Card = styled(Flex)`
  box-sizing: border-box;

  width: calc(100% - 20px);
  min-height: 400px;
  height: 100%;
  margin: 0 10px;
  padding: 16px 20px;

  background-color: ${color.colorCard};
  border: 2px solid ${color.colorLink};
  border-radius: 10px;

  overflow: hidden;

  ${media.md} {
    width: calc(100% - 12px);
    min-height: 360px;
    margin: 0 6px;
    padding: 14px 16px;
  }
`;

// line-height 1.15 evita colisão vertical quando o título do projeto quebra em 2 linhas
export const Titulo = styled.h3`
    line-height: 1.15;
    margin-top: 20px;
    font-weight: bold;
    font-size: clamp(1.0625rem, 1.4vw, 1.25rem);
    white-space: pre-line;

    color: ${color.colorTextBase};
`;

export const Descricao = styled.p`
    line-height: 1.35;
    margin-top: 12px;
    font-weight: normal;
    font-size: 15px;
    
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;

    color: ${color.colorTextBase};
`;

export const ImgContainer = styled.div`
  width: 100%;
  height: 200px;
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  overflow: hidden;
  border-radius: 15px;

  ${media.sm} {
    height: 165px;
  }
`;

export const Img = styled.img`
  display: block;

  width: 100%;
  height: 100%;

  object-fit: contain;
  border-radius: 15px;
`;

export const LinksContainer = styled(Flex)`
  width: 100%;
  margin-top: auto;
  padding-top: 16px;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 36px;
    min-height: 36px;
  }
`;