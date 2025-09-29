import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';

// Global Styles
const GlobalStyle = createGlobalStyle`
  :root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --light-color: #ecf0f1;
    --dark-color: #2c3e50;
    --accent-color: #e74c3c;
  }
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }
  
  body {
    line-height: 1.6;
    color: #333;
    background-color: #f9f9f9;
    padding: 0;
    margin: 0;
  }
`;

// Styled Components
const Header = styled.header`
  background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
  color: white;
  padding: 2rem 0;
  text-align: center;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const Authors = styled.p`
  font-style: italic;
  margin-bottom: 0.5rem;
`;

const Materia = styled.span`
  font-weight: 500;
  color: var(--light-color);
`;

const Section = styled.section`
  background: white;
  margin-bottom: 2rem;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  color: var(--primary-color);
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--light-color);
`;

const Subtitle = styled.h3`
  color: var(--secondary-color);
  margin: 1.5rem 0 1rem;
`;

const Paragraph = styled.p`
  margin-bottom: 1rem;
  line-height: 1.7;
`;

const List = styled.ul`
  margin: 1rem 0 1rem 2rem;
  line-height: 1.7;
`;

const ListItem = styled.li`
  margin-bottom: 0.5rem;
`;

const Highlight = styled.span`
  font-weight: bold;
  color: var(--accent-color);
`;

const App: React.FC = () => {
  return (
    <>
      <GlobalStyle />
      <Header>
        <Container>
          <Title>Metodología de Diseño de Redes</Title>
          <Authors>Daniel Rodríguez 30.001.938</Authors>
          <Authors>José Méndez 30.298.217</Authors>
          <Materia>Redes II</Materia>
        </Container>
      </Header>

      <Container>
        <Section>
          <SectionTitle>Introducción</SectionTitle>
          <Paragraph>
            El diseño de redes no es un proceso improvisado; sigue una serie de pasos para garantizar que la red cumpla con las necesidades del negocio. 
            En este documento exploraremos las metodologías fundamentales, la prioridad de tráfico y la convergencia de red.
          </Paragraph>
        </Section>

        <Section>
          <SectionTitle>1. Metodologías del Diseño de Red</SectionTitle>
          <Paragraph>
            Una de las metodologías más reconocidas es la de Cisco, conocida como <Highlight>PDIOO</Highlight> (Plan, Design, Implement, Operate, Optimize).
          </Paragraph>
          
          <Subtitle>Plan (Planificar)</Subtitle>
          <Paragraph>
            Fase inicial y más crítica donde se identifican los requisitos del negocio y técnicos. 
            Se analizan las necesidades de los usuarios, aplicaciones, tipo de tráfico, expectativas de rendimiento y seguridad.
          </Paragraph>
          
          <Subtitle>Design (Diseñar)</Subtitle>
          <Paragraph>
            Creación de la topología lógica y física de la red. Incluye selección de equipos, definición de direcciones IP, 
            protocolos de enrutamiento y configuración de seguridad.
          </Paragraph>
          
          <Subtitle>Implement (Implementar)</Subtitle>
          <Paragraph>
            Fase de construcción de la red. Instalación de dispositivos, configuración de software y pruebas de funcionamiento.
          </Paragraph>
          
          <Subtitle>Operate (Operar)</Subtitle>
          <Paragraph>
            Mantenimiento diario de la red, incluyendo monitoreo de rendimiento, resolución de problemas y gestión de seguridad.
          </Paragraph>
          
          <Subtitle>Optimize (Optimizar)</Subtitle>
          <Paragraph>
            Mejora continua del rendimiento y eficiencia de la red. Identificación de cuellos de botella y actualización de hardware/software.
          </Paragraph>

          <img src="/image.png" alt="Cisco Logo" width="100%" height="auto" />
        </Section>

        <Section>
          <SectionTitle>2. Prioridad de Tráfico en la Red (QoS)</SectionTitle>
          <img src="/image3.webp" alt="Cisco Logo" width="100%" height="auto"    />
          <Paragraph>
            En una red moderna, no todo el tráfico es igual. La Calidad de Servicio (QoS) es un conjunto de técnicas para gestionar el tráfico 
            y garantizar que las aplicaciones críticas tengan el rendimiento necesario.
          </Paragraph>
          
          <Subtitle>Clasificación</Subtitle>
          <Paragraph>
            Los dispositivos de red inspeccionan los paquetes para determinar a qué aplicación pertenecen (VoIP, video, datos, etc.).
          </Paragraph>
          
          <Subtitle>Marcado</Subtitle>
          <Paragraph>
            El tráfico se etiqueta con un valor de prioridad. El estándar más común es el DSCP (Differentiated Services Code Point).
          </Paragraph>
          
          <Subtitle>Gestión de la congestión</Subtitle>
          <List>
            <ListItem><strong>Colas (Queuing):</strong> Se crean colas separadas para diferentes prioridades de tráfico.</ListItem>
            <ListItem><strong>Modelado de tráfico (Traffic Shaping):</strong> Se regula la cantidad de tráfico para evitar congestión.</ListItem>
          </List>
        </Section>

        <Section>
          <SectionTitle>3. Convergencia de la Red</SectionTitle>
          <Paragraph>
            La convergencia de red es el concepto de utilizar una única infraestructura IP para transmitir voz, video y datos, 
            eliminando la necesidad de redes separadas para cada servicio.
          </Paragraph>
          
          <Subtitle>Beneficios</Subtitle>
          <List>
            <ListItem><strong>Reducción de costos:</strong> Menor inversión en infraestructura y mantenimiento.</ListItem>
            <ListItem><strong>Simplificación de la gestión:</strong> Un solo equipo puede gestionar toda la red.</ListItem>
            <li>Mayor flexibilidad para implementar nuevos servicios.</li>
            <li>Posibilidad de integrar servicios (ej: notificaciones de correo en teléfono IP).</li>
          </List>
          <img src="/image4.webp" alt="Cisco Logo"  width="100%" height="auto" />
        </Section>

        <Section>
          <SectionTitle>Conclusión</SectionTitle>
          <Paragraph>
            El diseño de redes efectivo requiere una metodología estructurada como PDIOO, comprensión de QoS para la priorización de tráfico, 
            y aprovechamiento de redes convergentes para mayor eficiencia. Estas competencias son esenciales para diseñar redes LAN que cumplan 
            con los requerimientos actuales y futuros de las organizaciones.
          </Paragraph>

          <img src="/image5.webp" alt="Cisco Logo"  width="100%" height="auto" />
        </Section>
      </Container>
    </>
  );
};

export default App;
