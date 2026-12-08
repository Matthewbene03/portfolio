//Arquivo de estilo para o CardTecnologias

import styled from "styled-components";
import { Carousel, Flex } from "antd";
import { media } from "../../config/theme/breakpoints";

export const CarouselContainer = styled.div`
    width: 100%;
    min-width: 0;
    padding: 35px 0px 44px;

    ${media.md} {
      padding: 24px 0px 36px;
    }
`;

export const StyledCarousel = styled(Carousel)`
  width: 100%;
  
  .slick-prev::after, .slick-next::after {
    display: none;
  }
  
  .slick-dots {
    bottom: -25px;
  }
`

// Centralização explícita do ícone no slide para alinhamento uniforme em qualquer resolução
export const Card = styled(Flex)`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 8px;
  padding: 6px 0;

  ${media.sm} {
    margin: 0 4px;
  }
`;

export const Titulo = styled.h3`
    line-height: 1.05;
    margin: 15px 0px;
    font-weight: bold;
    font-size: 30px;
    white-space: pre-line;
`;