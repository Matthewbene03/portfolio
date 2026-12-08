// Arquivos do antd
import { Flex } from "antd";

//Importar arquivo de estilo para o Card
import {
  Card,
  CarouselContainer,
  StyledCarousel,
} from "./styled"

// Hook responsivo para calcular quantidade de ícones por largura de tela
import { useResponsiveSlides } from "../../hooks/useResponsiveSlides";

//Arquivos de configurações da sections
import { cardTecnologia } from "../../data/card";

const TECNOLOGIAS_BREAKPOINTS = [
  { maxWidth: 360, slides: 3 },
  { maxWidth: 480, slides: 4 },
  { maxWidth: 767, slides: 5 },
  { maxWidth: 991, slides: 6 },
  { maxWidth: 1279, slides: 8 },
];

function CardTecnologias() {
  const limiteVisivel = 10;
  const deveUsarCarousel = cardTecnologia.length > limiteVisivel;
  const slidesToShow = useResponsiveSlides(TECNOLOGIAS_BREAKPOINTS, 10);

  if (!deveUsarCarousel) {
    return (
      <Flex
        justify="center"
        align="center"
        wrap
        gap={40}
        style={{
          width: '100%',
          minWidth: '0',
          padding: '20px 0px',
        }}>
        {cardTecnologia.map(({ id, icon: Icon, color, name }) => (
          <div  
          style={{
              margin: '0 10px',
          }}
          key={id}
          title={name}>
            <Icon
              size={48}
              color={color}
            />
          </div>
        ))}
      </Flex>
    )
  }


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
        {cardTecnologia.map(({ id, icon: Icon, name, color }) => (
          <div key={id}>
            <Card
              vertical
              align="center"
              justify="center"
              title={name}
            >
              <Icon
                size={48}
                color={color}
              />
            </Card>
          </div>
        ))}
      </StyledCarousel>
    </CarouselContainer>
  )
}

export default CardTecnologias