
import { ProductCard, ProductImage, ProductTitle, ProductPrice } from "./styles/ProductStyle";

function Product({ product }) {
  return (
    <ProductCard>
      <ProductImage src={product.image} alt={product.title} />
      <ProductTitle>{product.title}</ProductTitle>
      <ProductPrice>${product.price}</ProductPrice>
    </ProductCard>
  );
}

export default Product;
