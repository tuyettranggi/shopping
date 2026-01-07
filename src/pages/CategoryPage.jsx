import ProductCard from "../components/ProductCard";
import "../styles/category-page.css";

function CategoryPage({ title, products, onAddToCart }) {
  return (
    <div className="cat">
      <h1 className="cat__ttl">{title}</h1>

      <div className="cat__grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
