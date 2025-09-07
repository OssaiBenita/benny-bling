import styled from "styled-components";

export const ProductCard = styled.div`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  padding: 15px;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15);
  }
`;

export const ProductImage = styled.img`
  max-width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
`;

export const ProductTitle = styled.h3`
  font-size: 1.2rem;
  margin: 10px 0;
  color: #333;
`;

export const ProductPrice = styled.p`
  font-size: 1rem;
  font-weight: bold;
  color: #764ba2;
`;
