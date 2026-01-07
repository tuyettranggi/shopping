import "../styles/category-section.css";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";

function CategorySection({ title, products, link, onAddToCart }) {
  return (
    <section className="cat-section">
      <div className="cat-header">
        <h2>{title}</h2>
        <Link to={link}>Xem thêm</Link>
      </div>

      <div className="cat-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
