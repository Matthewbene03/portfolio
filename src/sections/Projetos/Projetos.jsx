// Componentes proprios utilizados para a criação da section Projetos
import SectionTitle from "../../components/SectionTitle/SectionTitle"
import CardProjetos from "../../components/CardProjetos/CardProjetos"

//Arquivos de configurações da section
import { sobreTitulo, titulo, align } from "../../data/projetos";

//Container responsivo da section
import { ProjetoSection } from "./style"

export default function Projetos() {

  return (
    <ProjetoSection
      id="projetos"
      vertical
      justify="center"
      align="flex-start">
      <SectionTitle
        sobreTitulo={sobreTitulo}
        titulo={titulo}
        align={align}
      />
      <CardProjetos/>
    </ProjetoSection>
  )
}