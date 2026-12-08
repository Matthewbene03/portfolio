import { createGlobalStyle } from "styled-components";
import { colorBgBase } from "../config/color";
import { media } from "../config/theme/breakpoints";

// Estilos globais ajustados para responsividade:
// - min-height: 100% e background escuro evitam faixas brancas em telas móveis
// - scroll-padding-top compensa o Header fixo ao navegar por âncoras
// - overflow-x: clip previne rolagem horizontal residual sem quebrar layout
const GlobalStyles = createGlobalStyle`

    *{
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    html, body, #root{
        scroll-behavior: smooth;
        scroll-padding-top: 100px;
        min-height: 100%;
        width: 100%;
        margin: 0;
        background-color: ${colorBgBase};
        overflow-x: clip;

        ${media.md} {
            scroll-padding-top: 76px;
        }
    }

    h1, h2, h3{
        font-family: "Oswald", sans-serif;
        font-optical-sizing: auto;
        font-weight: bold;
        font-style: normal;
    }
    
    a, p{
        font-family: "Funnel Sans", sans-serif;
        font-optical-sizing: auto;
        font-weight: normal;
        text-decoration: none;
    }
`;

export default GlobalStyles;