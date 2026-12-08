// Componentes proprios utilizados para a criação da section Contato
import SectionTitle from "../../components/SectionTitle/SectionTitle"

//Arquivos de configurações da section
import { sobreTitulo, titulo, align, paragrafo, contatos } from "../../data/contato";

//Componentes de estilos responsivos da pagina
import {
  ContatoSection,
  ContatoTextColumn,
  Descricao,
  LinksContados,
  ContainerLinksContados,
} from "./style"

export default function Contato() {

  return (
    <ContatoSection
      id="contato"
      justify="center"
      align="center">
      <ContatoTextColumn
        vertical
        justify="center"
        align="flex-start">
        <SectionTitle
          sobreTitulo={sobreTitulo}
          titulo={titulo}
          align={align} />
        <Descricao>
          {paragrafo}
        </Descricao>
      </ContatoTextColumn>
      <ContainerLinksContados>
        {contatos.map(({ id, icon: Icon, title, url }) => (
          <LinksContados
            key={id}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={title}>
            <Icon className="iconLinkContato"/>
            <p className="tituloLinkContato">
              {title}
            </p>
          </LinksContados>
        ))}
      </ContainerLinksContados>
    </ContatoSection>
  )
}