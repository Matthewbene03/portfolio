//Arquivo de estilo para a section Sobre

import styled from "styled-components";
import { Flex } from "antd";
import * as color from "../../config/color";
import { media, sectionHorizontalPadding } from "../../config/theme/breakpoints";

// Layout responsivo da seção Sobre: duas colunas em desktop e empilhado abaixo de 992px
export const SobreSection = styled(Flex)`
    width: 100%;
    padding: 110px ${sectionHorizontalPadding.desktop};
    gap: 32px;
    color: ${color.colorTextBase};

    ${media.lg} {
        flex-direction: column;
        align-items: stretch;
        padding: 72px ${sectionHorizontalPadding.tablet};
        gap: 32px;
    }

    ${media.md} {
        padding: 56px ${sectionHorizontalPadding.mobile};
        gap: 24px;
    }

    ${media.sm} {
        padding: 48px ${sectionHorizontalPadding.smallMobile};
    }
`;

export const SobreTextColumn = styled(Flex)`
    width: 40%;
    min-width: 0;
    color: ${color.colorTextBase};

    ${media.lg} {
        width: 100%;
    }
`;

export const SobreCardColumn = styled(Flex)`
    width: 60%;
    min-width: 0;
    margin: 0 auto;

    ${media.lg} {
        width: 100%;
    }
`;

export const Descricao = styled.p`
    margin: 10px 0px;
    line-height: 1.45;
    font-size: clamp(0.95rem, 1.3vw, 1.125rem);
    font-weight: normal;
    /* Fluxo contínuo evita palavras órfãs e linhas quebradas irregularmente em notebooks, tablets e celulares */
    white-space: normal;
    color: ${color.colorTextBase};
`;

export const Btn = styled.button`
    padding: 10px 20px;
    margin: 10px 0px;

    font-size: 18px;

    background-color: transparent;
    font-family: inherit;
    color: ${color.colorLink};
    border: 2px solid ${color.colorLink};
    border-radius: 10px;
    
    transition: background-color 0.7s;
    cursor: pointer;
    
    &:hover{
        background-color: ${color.colorLink};
        color: ${color.colorTextBase};
    }
`;

export const ParagrafoDescricao = styled.p`
    margin: 10px 0px;
    line-height: 1.3;
    font-size: 18px;
    font-weight: normal;
    white-space: pre-line;
    color: ${color.colorTextBase};
`;