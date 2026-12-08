//Importar arquivo de estilo para o Card
import {
  Card,
  Titulo,
  Descricao,
  CarouselContainer,
  StyledCarousel,
} from "./styled"

// Hook responsivo para garantir slidesToShow preciso em qualquer resolução
import { useResponsiveSlides } from "../../hooks/useResponsiveSlides";

//Arquivos de configurações da sections
import {cardSobre} from "../../data/card";

const SOBRE_BREAKPOINTS = [
  { maxWidth: 600, slides: 1 },
  { maxWidth: 1279, slides: 2 },
];

function CardSobre() {
  const slidesToShow = useResponsiveSlides(SOBRE_BREAKPOINTS, 3);

  return (
    <CarouselContainer>
      <StyledCarousel
        key={slidesToShow}
        slidesToShow={slidesToShow}
        slidesToScroll={1}
        arrows={false}
        draggable
        autoplay
        autoplaySpeed={2000}
      >
        {cardSobre.map(({ id, icon: Icon, title, description }) => (
          <div key={id}>
            <Card
              vertical
              align="center"
              justify="center"
            >
              <Icon />
              <Titulo>{title}</Titulo>
              <Descricao>{description}</Descricao>
            </Card>
          </div>
        ))}
      </StyledCarousel>
    </CarouselContainer>
  )
}

export default CardSobre