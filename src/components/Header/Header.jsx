import { useState } from 'react';
import { Button, Drawer } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import { Nav, ImgLogo, DesktopNav, MobileMenuButton, MobileNavList, MobileNavItem, DivLogo, Nome } from "./styled";
import * as color from "../../config/color";

const NavItens = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  // { id: 'experiencias', label: 'Experiencias' },
  // { id: 'feedbacks', label: 'Feedbacks' },
  { id: 'contato', label: 'Contato' },
]

function Header() {
  // Estado para controlar a abertura do menu lateral (Drawer) em dispositivos móveis
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleScroll = (id) => {
    setDrawerOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <Nav className='margin-left-right-80porc'>
      <DivLogo>
        <img src="/formato-html.png" alt="" />
        <Nome>Matheus Benevenuto</Nome>
        {/* <ImgLogo src="/gemini-svg.svg" alt='Logo do Matheus Benevenuto' /> */}
      </DivLogo>

      {/* Navegação em linha exibida em tablets e desktops */}
      <DesktopNav>
        {NavItens.map(({ id, label }) => (
          <Button
            className='btnAncora'
            type='link'
            key={id}
            onClick={() => handleScroll(id)}
          >
            {label}
          </Button>
        ))}
      </DesktopNav>

      {/* Botão hambúrguer exibido apenas em telas menores que 768px */}
      <MobileMenuButton
        type="text"
        icon={<MenuOutlined />}
        aria-label="Abrir menu de navegação"
        onClick={() => setDrawerOpen(true)}
      />

      {/* Menu lateral responsivo preservando a paleta escura e dourada do site */}
      <Drawer
        title="Navegação"
        placement="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={260}
        styles={{
          header: {
            backgroundColor: color.colorBgBase,
            borderBottom: "1px solid rgba(165, 104, 25, 0.25)",
          },
          body: {
            backgroundColor: color.colorBgBase,
            padding: "24px 16px",
          },
        }}
      >
        <MobileNavList>
          {NavItens.map(({ id, label }) => (
            <MobileNavItem
              type="text"
              key={id}
              onClick={() => handleScroll(id)}
            >
              {label}
            </MobileNavItem>
          ))}
        </MobileNavList>
      </Drawer>
    </Nav>
  )
}

export default Header