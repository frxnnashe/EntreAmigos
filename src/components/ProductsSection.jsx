import React from 'react';
import styled from 'styled-components';

import carneImg from '/img/budinmarmolado.jpg';
import polloImg from '/img/budinchocolate.jpg';
import capreseImg from '/img/budinlimon.png';
import jyqImg from '/img/budinnaranja.png';
import verduraImg from '/img/budinvainilla.jpg';
import arabeImg from '/img/budinalmendrado.jpg';

const empanadas = [
  { titulo: 'Marmolado', descripcion: 'Budin Marmolado que combina la excelencia del chocolate y la vainilla.', precio: 2500, imagen: carneImg },
  { titulo: 'Chocolate', descripcion: 'Budin de sabroso chocolate de cacao 100% con la mejor calidad de ingredientes.', precio: 2500, imagen: polloImg },
  { titulo: 'Limon', descripcion: 'Budin con el mejor limon natural y sus trozos sobre el budin junto al glaseado', precio: 2500, imagen: capreseImg },
  { titulo: 'Naranja', descripcion: 'Budin de la mejor naranja de huerta natural con trozos y glaseado', precio: 2500, imagen: jyqImg },
  { titulo: 'Vainilla', descripcion: 'El clasico de vainilla, budin infaltable y a excelente precio con la mejor esponjosidad', precio: 2000, imagen: verduraImg },
  { titulo: 'Almendrado', descripcion: 'Un infaltable de vainilla o chocolate con el mejor agregado, almendras de la mejor calidad', precio: 2700, imagen: arabeImg },
];

const NuestrasEmpanadas = ({ onAddToCart }) => {
  return (
    <Section className="bg-stone-800" id='Empanadas'>
      <h2 id="ComprarAhora">Nuestros Budines</h2>
      <Grid>
        {empanadas.map((emp, index) => (
          <Card
            key={index}
            titulo={emp.titulo}
            descripcion={emp.descripcion}
            precio={emp.precio}
            imagen={emp.imagen}
            onAddToCart={() => onAddToCart(emp)}
          />
        ))}
      </Grid>
    </Section>
  );
};

const Card = ({ titulo, descripcion, precio, imagen, onAddToCart }) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="card-img" style={{ backgroundImage: `url(${imagen})` }} />
        <div className="card-info">
          <p className="text-title">{titulo}</p>
          <p className="text-body">{descripcion}</p>
        </div>
        <div className="card-footer">
          <span className="text-title">${precio}</span>
          <div className="card-button" onClick={onAddToCart}>
            <svg className="svg-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 
                0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2zM7.16 
                12l.84 2h8.99l2.83-5.5H6.21L5.27 4H2v2h2l3.6 
                7.59L5.25 16c-.2.36-.25.78-.13 1.17.12.39.39.72.75.93.36.2.78.25 
                1.17.13.39-.12.72-.39.93-.75L9.1 15h7.45c.75 0 1.41-.41 
                1.75-1.03l3.58-6.49A1 1 0 0 0 21 6H5.21l-.94-2H1v2h2l3.6 
                7.59-.44.8z" />
            </svg>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const Section = styled.section`
  padding: 2rem;
  text-align: center;

  h2 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    color: #facc15; /* Amarillo contraste */
    font-weight: bold;
  }
`;

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
`;

const StyledWrapper = styled.div`
  .card {
    width: 300px;
    height: 360px;
    padding: .8em;
    background: #f5f5f5;
    border-radius: 1rem;
    box-shadow: 0 1px 5px rgba(0,0,0,0.15);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: 0.3s;
  }

  .card-img {
    height: 50%;
    width: 100%;
    border-radius: .8rem;
    background-size: cover;
    background-position: center;
    background-color: #ffcaa6;
    transition: transform 0.3s ease;
  }

  .card-info {
    padding-top: 10px;
  }

  .text-title {
    font-weight: 900;
    font-size: 1.3em;
    line-height: 1.5;
  }

  .text-body {
    font-size: .9em;  
    padding-bottom: 10px;
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 10px;
    border-top: 1px solid #ddd;
  }

  .card-button {
    border: 1px solid #252525;
    display: flex;
    padding: .4em;
    cursor: pointer;
    border-radius: 50%;
    background-color: white;
    transition: background-color 0.3s;
  }

  .card-button:hover {
    background-color: #ffcaa6;
  }

  svg {
    width: 22px;
    height: 22px;
    color: #333;
  }

  .card-img:hover {
    transform: translateY(-10px);
    box-shadow: rgba(0, 0, 0, 0.1) 0px 10px 20px;
  }
`;

export default NuestrasEmpanadas;
