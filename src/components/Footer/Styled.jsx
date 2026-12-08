import styled from "styled-components";
import * as color from "../../config/color";
import { media, sectionHorizontalPadding } from "../../config/theme/breakpoints";
import '../../styles/fontes.css';

// Substituída altura fixa (100px) por min-height + padding adaptativo para evitar
// corte ou sobreposição de conteúdo quando os blocos quebram em coluna no tablet/mobile.
export const ContainerFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  
  min-height: 100px;
  padding: 20px ${sectionHorizontalPadding.desktop};
  margin-top: 20px;

  background: ${color.colorHeaderFooter};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(165, 104, 25, 0.15);
  color: ${color.colorTextBase};
  
  z-index: 100;

  ${media.lg} {
    flex-direction: column;
    justify-content: center;
    text-align: center;
    padding: 28px ${sectionHorizontalPadding.tablet};
    gap: 18px;
  }

  ${media.md} {
    padding: 24px ${sectionHorizontalPadding.mobile};
  }

  ${media.sm} {
    padding: 24px ${sectionHorizontalPadding.smallMobile};
  }
`;

export const ContainerLogo = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 6px;
    max-width: 340px;

    p {
      font-size: 14px;
      line-height: 1.4;
    }
`;

export const Nome = styled.p`
  color: ${color.colorPrimary};
  font-family: "Oswald", sans-serif;
  font-size: 18px;
`

export const ImgLogo = styled.img`
  width: 35px;
  height: 35px;
  filter: grayscale(100%);
  object-fit: contain;
  color: ${color.colorPrimary};
`;

export const CopyrightText = styled.div`
  text-align: center;

  p {
    font-size: 14px;
    line-height: 1.4;
  }
`;

// flex-shrink: 0 evita quebra dos 3 ícones em "2 + 1" em larguras intermediárias (ex.: 1024px)
export const ContainerLinksContados = styled.div`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    gap: 16px 24px;
`;

export const LinksContados = styled.a`
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    min-width: 40px;
    min-height: 40px;
    
    & .iconLinkContato{
        font-size: 28px;
    }
`;