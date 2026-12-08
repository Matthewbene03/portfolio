// Componentes proprios utilizados para a criação da section Tecnologias
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import CardTecnologias from "../../components/CardTecnologias/CardTecnologias"

//Arquivos de configurações da section
import { sobreTitulo, titulo, align } from "../../data/tecnologias";

//Container responsivo da section
import { TecnologiaSection } from "./style"

export default function Tecnologias() {

  return (
    <TecnologiaSection
      id="tecnologias"
      vertical
      justify="center"
      align="flex-start">
      <SectionTitle
        sobreTitulo={sobreTitulo}
        titulo={titulo}
        align={align}
      />
      <CardTecnologias/>
    </TecnologiaSection>
  )
}