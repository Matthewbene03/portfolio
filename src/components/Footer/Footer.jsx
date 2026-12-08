// Mantida grafia './Styled.jsx' correspondente ao arquivo rastreado no repositório
import { ContainerFooter, ImgLogo, ContainerLogo, ContainerLinksContados, LinksContados, CopyrightText, Nome} from "./Styled.jsx";
import { redesSociais } from "../../data/contato";


function Footer() {

  return (
    <ContainerFooter>
      <ContainerLogo>
        <ImgLogo src="/formato-html.png" alt="" />
        <Nome>Matheus Benevenuto</Nome>
        {/* <ImgLogo src="/gemini-svg.svg" alt='Logo do Matheus Benevenuto' /> */}
        <p>Transformando ideias em soluções através da tecnologia.</p>
      </ContainerLogo>

      <CopyrightText>
        <p>© 2026 Matheus Benevenuto. Todos os direitos reservados.</p>
      </CopyrightText>

      <ContainerLinksContados>
        {redesSociais.map(({ id, icon: Icon, title, url }) => (
          <LinksContados
            key={id}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={title}>
            <Icon
              size={50} className="iconLinkContato" />
          </LinksContados>
        ))}
      </ContainerLinksContados>
    </ContainerFooter>
  )
}

export default Footer;
