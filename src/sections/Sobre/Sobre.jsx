// Componentes proprios utilizados para a criação da section Sobre
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import CardSobre from "../../components/CardSobre/CardSobre"

//Arquivos de configurações da sections
import { sobreTitulo, titulo, align, paragrafo } from "../../data/sobre";

//Componentes proprios utilizados na section
import urlSobreImg from "../../img/imagensTestes/euIa.png"

//Componentes de estilos responsivos da pagina
import {
  SobreSection,
  SobreTextColumn,
  SobreCardColumn,
  Descricao,
  SobreImg
} from "./style"

function Sobre() {
  return (
    <SobreSection
      id="sobre"
      justify="center"
      align="center">
      <SobreImg>
        <img src={urlSobreImg} alt="" />
      </SobreImg>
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
        <SobreCardColumn
          align="center"
          justify="center">
          <CardSobre />
        </SobreCardColumn>
      </SobreTextColumn>
    </SobreSection>
  )
}

export default Sobre;