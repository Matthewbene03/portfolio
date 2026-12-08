import styled from "styled-components";
import { Button } from "antd";
import * as color from "../../config/color";
import { media, sectionHorizontalPadding } from "../../config/theme/breakpoints";
import '../../styles/fontes.css';

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  
  height: 100px;
  padding: 0 ${sectionHorizontalPadding.desktop};
  
  position: fixed;
  top: 0px;
  left: 0px;
  right: 0px;

  background: ${color.colorHeaderFooter};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(165, 104, 25, 0.15);
  color: ${color.colorTextBase};
  
  z-index: 1000;
  
  .btnAncora{    
    margin-right: 10px;
    font-weight: bold;
    text-decoration: none;
  }

  .btnAncora:hover{
    border-bottom: 2px solid ${color.CorCinza};
  }

  /* Reduz altura e padding lateral em tablets para evitar aperto visual */
  ${media.lg} {
    height: 84px;
    padding: 0 ${sectionHorizontalPadding.tablet};
  }

  /* Compacta barra fixa em celulares mantendo área confortável de toque */
  ${media.md} {
    height: 76px;
    padding: 0 ${sectionHorizontalPadding.mobile};
  }

  ${media.sm} {
    padding: 0 ${sectionHorizontalPadding.smallMobile};
  }
`;

export const DivLogo = styled.div`
  display: flex;
  flex-direction: row;
  gap: 15px;
  align-items: center;
  justify-content: center;

  img{
    color: ${color.colorPrimary};
  }
`

export const Nome = styled.p`
  color: ${color.colorPrimary};
  font-family: "Oswald", sans-serif;
  font-size: 18px;
`

export const ImgLogo = styled.img`
  display: block;
  width: 48px;
  height: 48px;
  object-fit: contain;

  ${media.md} {
    width: 40px;
    height: 40px;
  }
`;

// Container dos links inline visível em desktop e tablet
export const DesktopNav = styled.div`
  display: flex;
  align-items: center;

  ${media.md} {
    display: none;
  }
`;

// Botão de menu hambúrguer exibido apenas em dispositivos móveis
export const MobileMenuButton = styled(Button)`
  display: none;
  align-items: center;
  justify-content: center;
  color: ${color.colorLink};
  font-size: 22px;
  width: 44px;
  height: 44px;

  &:hover,
  &:focus {
    color: ${color.colorPrimary} !important;
    background-color: rgba(201, 149, 82, 0.12) !important;
  }

  ${media.md} {
    display: inline-flex;
  }
`;

// Lista vertical de navegação dentro do Drawer mobile
export const MobileNavList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const MobileNavItem = styled(Button)`
  width: 100%;
  min-height: 46px;
  justify-content: flex-start;
  font-size: 16px;
  font-weight: bold;
  color: ${color.colorTextBase};
  text-align: left;

  &:hover,
  &:focus {
    color: ${color.colorLink} !important;
    background-color: rgba(201, 149, 82, 0.1) !important;
  }
`;