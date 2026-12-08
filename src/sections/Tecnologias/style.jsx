//Arquivo de estilo para a section Tecnologias

import styled from "styled-components";
import { Flex } from "antd";
import * as color from "../../config/color";
import { media, sectionHorizontalPadding } from "../../config/theme/breakpoints";

// Container responsivo da seção Tecnologias substituindo estilos inline rígidos
export const TecnologiaSection = styled(Flex)`
    width: 100%;
    padding: 0 ${sectionHorizontalPadding.desktop};
    margin: 50px auto;
    color: ${color.colorTextBase};

    ${media.lg} {
        padding: 0 ${sectionHorizontalPadding.tablet};
        margin: 40px auto;
    }

    ${media.md} {
        padding: 0 ${sectionHorizontalPadding.mobile};
        margin: 32px auto;
    }

    ${media.sm} {
        padding: 0 ${sectionHorizontalPadding.smallMobile};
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