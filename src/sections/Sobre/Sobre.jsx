// Componentes proprios utilizados para a criação da section Sobre
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import CardSobre from "../../components/CardSobre/CardSobre"

//Arquivos de configurações da sections
import { sobreTitulo, titulo, align, paragrafo } from "../../data/sobre";

//Componentes de estilos responsivos da pagina
import {
  SobreSection,
  SobreTextColumn,
  SobreCardColumn,
  Descricao,
} from "./style"

function Sobre() {
  return (
    <SobreSection
      id="sobre"
      justify="center"
      align="center">
      <SobreTextColumn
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
      </SobreTextColumn>
      <SobreCardColumn
        align="center"
        justify="center">
        <CardSobre />
      </SobreCardColumn>
    </SobreSection>
  )
}

export default Sobre;