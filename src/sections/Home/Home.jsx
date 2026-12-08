import { DownloadOutlined } from '@ant-design/icons'

//Arquivos de configurações da sections
import { sobreTitulo, titulo, paragrafo, btnCurriculo } from "../../data/home"
import { contatosPrincipais } from "../../data/contato"

//Componentes proprios utilizados na section
import urlImg from "../../img/imagensTestes/Programador em Espaço Tech Flutuante.png"

//Arquivos de estilos para a section Home (containers responsivos no style.jsx)
import {
  HomeSection,
  HomeTextColumn,
  HomeImageColumn,
  ActionsRow,
  SobreTitulo,
  Titulo,
  Descricao,
  BtnCurriculo,
  BtnContatos,
  Img,
} from "./style"

export default function Home() {

  return (
    <HomeSection
      id="inicio"
      justify="center"
      align="center">
      <HomeTextColumn
        vertical
        justify="center"
        align="flex-start">
        <SobreTitulo>{sobreTitulo}</SobreTitulo>
        <Titulo>{titulo}</Titulo>
        <Descricao>{paragrafo}</Descricao>
        <ActionsRow>
          <BtnCurriculo
            href="/documents/curriculo/Matheus_Benevenuto_Ferreira_vaga_estagio.pdf"
            target="_blank"
            rel="noreferrer">
            <DownloadOutlined /> {btnCurriculo}
          </BtnCurriculo>

          {contatosPrincipais.map(({ id, icon: Icon, title, url }) => (
            <BtnContatos
              key={id}
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={title}>
              <Icon className="iconLinkContato" />
            </BtnContatos>
          ))}
        </ActionsRow>
      </HomeTextColumn>
      <HomeImageColumn
        align="center"
        justify="center">
        <Img src={urlImg} alt="Ilustração de apresentação de Matheus Benevenuto" />
      </HomeImageColumn>
    </HomeSection>
  )
}