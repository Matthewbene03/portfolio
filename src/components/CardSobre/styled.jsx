//Arquivo de estilo para o CardSobre

import styled from "styled-components";
import * as color from "../../config/color";
import { Carousel, Flex } from "antd";
import { media } from "../../config/theme/breakpoints";

export const CarouselContainer = styled.div`
    width: 100%;
    min-width: 0;
    padding-bottom: 28px;
`;

export const StyledCarousel = styled(Carousel)`
  width: 100%;
  
  .slick-prev::after,
  .slick-next::after {
    display: none;
  }

  .slick-dots {
    bottom: -25px;
  }
`

// Altura mínima flexível e tipografia escalável impedem estouro em cards estreitos
export const Card = styled(Flex)`
  box-sizing: border-box;

  width: calc(100% - 20px);
  min-height: 280px;
  height: 300px;
  margin: 0 10px;
  padding: 28px 20px;

  line-height: 1.3;
  font-weight: bold;
  font-size: clamp(2.125rem, 3vw, 3.125rem);
  text-align: center;

  background-color: ${color.colorCard};
  color: ${color.colorLink};

  border: 2px solid ${color.colorLink};
  border-radius: 10px;

  ${media.md} {
    width: calc(100% - 12px);
    height: auto;
    min-height: 230px;
    margin: 0 6px;
    padding: 24px 16px;
  }
`;

export const Titulo = styled.h3`
    line-height: 1.1;
    margin: 14px 0px 10px;
    font-weight: bold;
    font-size: clamp(1.25rem, 1.7vw, 1.875rem);
    white-space: pre-line;
    overflow-wrap: break-word;
`;

export const Descricao = styled.p`
    line-height: 1.4;
    font-size: clamp(0.9rem, 1.15vw, 1.125rem);
    white-space: pre-line;
    color: ${color.colorTextBase};
`;