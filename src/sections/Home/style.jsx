//Arquivo de estilo para a section Home

import styled from "styled-components";
import { Flex } from "antd";
import * as color from "../../config/color";
import { media, sectionHorizontalPadding } from "../../config/theme/breakpoints";

// Container principal da Home com padding superior para compensar o Header fixo
// e empilhamento vertical abaixo de 992px para evitar colunas estreitas em tablets/celulares.
export const HomeSection = styled(Flex)`
    width: 100%;
    min-height: 100vh;
    padding: 100px ${sectionHorizontalPadding.desktop} 32px;
    margin: 0 auto;
    gap: 32px;
    color: ${color.colorTextBase};

    ${media.lg} {
        flex-direction: column;
        min-height: auto;
        padding: 112px ${sectionHorizontalPadding.tablet} 48px;
        gap: 36px;
    }

    ${media.md} {
        padding: 100px ${sectionHorizontalPadding.mobile} 36px;
        gap: 28px;
    }

    ${media.sm} {
        padding: 96px ${sectionHorizontalPadding.smallMobile} 32px;
    }
`;

export const HomeTextColumn = styled(Flex)`
    width: 42%;
    min-width: 0;
    color: ${color.colorTextBase};

    /* Em notebooks compactos (ex.: 1024px), dá mais largura à coluna de texto
       para que o botão de currículo e os ícones de contato permaneçam na mesma linha */
    ${media.xl} {
        width: 48%;
    }

    ${media.lg} {
        width: 100%;
    }
`;

export const HomeImageColumn = styled(Flex)`
    width: 58%;
    min-width: 0;
    height: calc(100vh - 140px);
    max-height: 760px;
    margin: 0 auto;

    ${media.xl} {
        width: 52%;
    }

    ${media.lg} {
        width: 100%;
        height: auto;
        max-height: 420px;
    }

    ${media.sm} {
        max-height: 300px;
    }
`;

// Linha de botões com flex-wrap para não estourar a largura em telas estreitas
// e espaçamento ajustado em celulares pequenos (320px) para evitar ícone órfão na 2ª linha
export const ActionsRow = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 14px;
    width: 100%;
    margin-top: 12px;

    ${media.xl} {
        gap: 10px 10px;
    }

    ${media.xs} {
        gap: 8px;
    }
`;

export const SobreTitulo = styled.p`
    line-height: 1.3;
    color: ${color.colorLink};
    font-weight: bold;
    font-size: clamp(1.125rem, 1.8vw, 1.5625rem);
`;

export const Titulo = styled.h1`
    line-height: 0.95;
    margin: 15px 0px;
    font-weight: bold;
    font-size: clamp(2.35rem, 5.2vw, 4.375rem);
    white-space: pre-line;
    color: ${color.colorTextBase};

    ${media.md} {
        line-height: 1.02;
        margin: 12px 0px;
    }
`;

export const Descricao = styled.p`
    line-height: 1.4;
    font-size: clamp(0.95rem, 1.3vw, 1.125rem);
    white-space: pre-line;
    color: ${color.colorTextBase};
`;

export const BtnCurriculo = styled.a`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 20px;
    margin: 4px 0px;

    font-size: 17px;
    white-space: nowrap;

    background-color: transparent;
    font-family: inherit;
    color: ${color.colorLink};
    border: 2px solid ${color.colorLink};
    border-radius: 10px;
    
    transition: background-color 0.7s, color 0.3s;
    cursor: pointer;
    
    &:hover{
        background-color: ${color.colorLink};
        color: ${color.colorTextBase};
    }

    ${media.xl} {
        padding: 9px 15px;
        font-size: 15px;
    }

    ${media.xs} {
        padding: 8px 12px;
        font-size: 14px;
    }
`;

export const BtnContatos = styled(BtnCurriculo)`
    min-width: 44px;
    padding: 10px 14px;
    color: ${color.CorCinzaClaro};
    border: 2px solid ${color.CorCinzaClaro};
    
    &:hover{
        background-color: ${color.CorCinzaClaro};
        color: ${color.CorCinzaEscuro};
    }

    ${media.xl} {
        min-width: 40px;
        padding: 9px 11px;
    }

    ${media.xs} {
        min-width: 38px;
        min-height: 40px;
        padding: 8px 10px;
    }
`;

export const Img = styled.img`
  display: block;
  width: 90%;
  height: 90%;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;

  ${media.lg} {
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 400px;
  }

  ${media.sm} {
    max-height: 280px;
  }
`;