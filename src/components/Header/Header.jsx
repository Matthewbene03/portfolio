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
            href={`#${id}`}
          >
            {label}
          </Button>
        ))}
      </div>
    </Nav>
  )
}

export default Header