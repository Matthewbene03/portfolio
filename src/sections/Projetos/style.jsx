//Arquivo de estilo para a section Projetos

import styled from "styled-components";
import { Flex } from "antd";
import * as color from "../../config/color";
import { media, sectionHorizontalPadding } from "../../config/theme/breakpoints";

// Container responsivo da seção Projetos ajustando espaçamento vertical em tablets e celulares
export const ProjetoSection = styled(Flex)`
    width: 100%;
    padding: 110px ${sectionHorizontalPadding.desktop};
    margin: 50px auto;
    color: ${color.colorTextBase};

    ${media.lg} {
        padding: 72px ${sectionHorizontalPadding.tablet};
        margin: 24px auto;
    }

    ${media.md} {
        padding: 56px ${sectionHorizontalPadding.mobile};
        margin: 16px auto;
    }

    ${media.sm} {
        padding: 48px ${sectionHorizontalPadding.smallMobile};
    }
`;

export const Descricao = styled.p`
    margin: 10px 0px;
    line-height: 1.3;
    font-size: 18px;
    font-weight: normal;
    white-space: pre-line;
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