import styled from "styled-components";
import * as color from "../../config/color";
import { media } from "../../config/theme/breakpoints";

// Tipografia fluida para evitar títulos excessivos em celulares e manter
// a proporção original no desktop; line-height 1.08 evita sobreposição em quebras de linha.
export const SobreTitulo = styled.span`
    line-height: 1.3;
    color: ${color.colorLink};
    font-weight: bold;
    font-size: clamp(1.125rem, 1.8vw, 1.5625rem);
`;

export const Titulo = styled.h2`
    line-height: 1.05;
    margin: 15px 0px;
    font-weight: bold;
    font-size: clamp(1.75rem, 3vw, 2.5rem);
    white-space: pre-line;
    color: ${color.colorTextBase};

    ${media.md} {
        line-height: 1.12;
        margin: 10px 0px;
    }
`;
