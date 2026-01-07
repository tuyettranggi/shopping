import "../styles/product-card.css";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price.toLocaleString()}đ</p>
      <button onClick={onAddToCart}>
        Thêm vào giỏ
      </button>
    </div>
  );
}

export default ProductCard;
