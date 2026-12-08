// Arquivos do antd
import {
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";

//Importar arquivo de estilo para o Card
import {
  Card,
  CardItem,
  CardsGrid,
  Titulo,
  Descricao,
  Img,
  ImgContainer,
  LinksContainer,
  CarouselContainer,
  StyledCarousel,
} from "./styled";

// Hook responsivo para exibir 3 cards no desktop, 2 em tablets/notebooks e 1 em celulares
import { useResponsiveSlides } from "../../hooks/useResponsiveSlides";

//Arquivos de configurações da sections
import { cardProjetos } from "../../data/card";

const PROJETOS_BREAKPOINTS = [
  { maxWidth: 767, slides: 1 },
  { maxWidth: 1279, slides: 2 },
];

function CardProjetos() {
  const limiteVisivel = 3;
  const deveUsarCarousel = cardProjetos.length > limiteVisivel;
  const slidesToShow = useResponsiveSlides(PROJETOS_BREAKPOINTS, limiteVisivel);

  const conteudoCard = () => {
    return cardProjetos.map(({
      id,
      title,
      description,
      img,
      gitHub,
      deploy,
    }) => {
      const GitHubIcon = gitHub.icon;
      const DeployIcon = deploy.icon;

      return (
        <CardItem key={id}>
          <Card
            vertical
            align="flex-start"
            justify="flex-start"
          >
            <ImgContainer>
              <Img
                src={img}
                alt={`Imagem do projeto ${title}`}
              />
            </ImgContainer>

            <Titulo>{title}</Titulo>

            <Descricao>{description}</Descricao>

            <LinksContainer
              gap={16}
              align="center"
            >
              {gitHub.url && (
                <a
                  href={gitHub.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub do projeto ${title}`}
                >
                  <GitHubIcon size={25} />
                </a>
              )}

              {deploy.url && (
                <a
                  href={deploy.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Abrir projeto ${title}`}
                >
                  <DeployIcon size={25} />
                </a>
              )}
            </LinksContainer>
          </Card>
        </CardItem>
      );
    });
  };

  if (!deveUsarCarousel) {
    return (
      <CardsGrid
        justify="center"
        align="stretch"
        wrap
        gap={40}
      >
        {conteudoCard()}
      </CardsGrid>
    )
  }

  return (
    <CarouselContainer>
      <StyledCarousel
        key={slidesToShow}
        slidesToShow={slidesToShow}
        slidesToScroll={1}
        arrows
        draggable
        prevArrow={<LeftOutlined />}
        nextArrow={<RightOutlined />}
      >
        {conteudoCard()}
      </StyledCarousel>
    </CarouselContainer>
  )
}

export default CardProjetos