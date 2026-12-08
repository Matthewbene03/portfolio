//Arquivo de estilo para a section Contato

import styled from "styled-components";
import { Flex } from "antd";
import * as color from "../../config/color";
import { media, sectionHorizontalPadding } from "../../config/theme/breakpoints";

// Container responsivo da seção Contato: empilha texto e grade de ícones abaixo de 992px
export const ContatoSection = styled(Flex)`
    width: 100%;
    padding: 40px ${sectionHorizontalPadding.desktop};
    margin: 50px auto;
    gap: 40px;
    color: ${color.colorTextBase};

    ${media.lg} {
        flex-direction: column;
        align-items: stretch;
        padding: 40px ${sectionHorizontalPadding.tablet};
        margin: 32px auto;
        gap: 32px;
    }

    ${media.md} {
        padding: 32px ${sectionHorizontalPadding.mobile};
        margin: 24px auto;
        gap: 28px;
    }

    ${media.sm} {
        padding: 28px ${sectionHorizontalPadding.smallMobile};
    }
`;

export const ContatoTextColumn = styled(Flex)`
    flex: 1;
    min-width: 0;
    color: ${color.colorTextBase};

    ${media.lg} {
        width: 100%;
    }
`;

export const Descricao = styled.p`
    margin: 10px 0px;
    line-height: 1.4;
    font-size: clamp(0.95rem, 1.3vw, 1.125rem);
    font-weight: normal;
    white-space: pre-line;
    color: ${color.colorTextBase};

    ${media.lg} {
        white-space: normal;
    }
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

// Grade adaptativa: 3 colunas em desktop/tablet e 2 colunas em celulares para evitar aperto
export const ContainerLinksContados = styled.div`
    flex: 1;
    min-width: 0;
    width: 100%;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px 32px;

    ${media.sm} {
        grid-template-columns: repeat(2, 1fr);
        gap: 18px 16px;
    }
`;

export const LinksContados = styled.a`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 6px;
    min-height: 44px;
    padding: 8px 4px;
    
    & .iconLinkContato{
        font-size: clamp(2rem, 4vw, 2.5rem);
    }

    & .tituloLinkContato {
        font-size: 15px;
    }
`;