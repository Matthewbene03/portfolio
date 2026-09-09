import { Button } from 'antd';
import { Nav, ImgLogo } from "./styled";

const NavItens = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'projetos', label: 'Projetos' },
  // { id: 'experiencias', label: 'Experiencias' },
  // { id: 'feedbacks', label: 'Feedbacks' },
  { id: 'contato', label: 'Contato' },
]

function Header() {

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <Nav className='margin-left-right-80porc'>
      <div>
        <ImgLogo src="/gemini-svg.svg" alt='Logo do Matheus Benevenuto' />
      </div>

      <div>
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
      </div>
    </Nav>
  )
}

export default Header