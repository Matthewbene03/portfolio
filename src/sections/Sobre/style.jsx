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
    box-sizing: border-box;

    align-items: stretch;

    ${media.lg} {
        flex-direction: column;
        align-items: center;
        padding: 72px ${sectionHorizontalPadding.tablet};
        gap: 32px;
        
        border-top: 1px solid ${color.colorBorderSecondary || "#30394A"};
    }

    ${media.md} {
        padding: 56px ${sectionHorizontalPadding.mobile};
        gap: 24px;
    }

    ${media.sm} {
        padding: 48px ${sectionHorizontalPadding.smallMobile};
    }
`;

export const SobreImg = styled(Flex)`
    width: 40%;
    min-width: 0;
    flex-shrink: 0;
    align-self: stretch;

    img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    ${media.lg} {
        width: 100%;
        height: auto;
        align-self: center;
        justify-content: center;
        align-items: center;

        img {
            width: 100%;
            max-width: 480px;
            height: auto;
            object-fit: contain;
        }
}
`;

export const SobreTextColumn = styled(Flex)`
    flex: 1;
    min-width: 0;
    gap: clamp(16px, 2vw, 26px);

    color: ${color.colorTextBase};

    ${media.lg} {
        width: 100%;
        flex: none;
        gap: 22px;
    }

    ${media.md} {
        gap: 18px;
    }

    ${media.sm} {
        gap: 16px;
    }
`;

export const SobreCardColumn = styled(Flex)`
    width: 100%;
    min-width: 0;

    margin-top: 8px;
    gap: 16px;

    flex-wrap: wrap;
    align-items: stretch;
    justify-content: flex-start;

    ${media.lg} {
        margin-top: 4px;
        gap: 14px;
    }

    ${media.md} {
        gap: 12px;
    }

    ${media.sm} {
        gap: 10px;
    }
`;

export const Descricao = styled.p`
    width: 100%;
    max-width: 75ch;
    margin: 0;
    line-height: 1.6;
    font-size: clamp(0.95rem, 1.2vw, 1.125rem);
    font-weight: normal;
    white-space: normal;
    overflow-wrap: break-word;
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