import "../styles/product-detail.css";

function ProductDetail({ onAddToCart }) {
  return (
    <div className="product">
      <div className="product__img">
        <img
          src="https://flowercorner.b-cdn.net/image/cache/catalog/products/APR_2024/hat-nang-am-1.jpg.webp"
          alt="Hoa sinh nhật"
        />
      </div>

      <div className="product__info">
        <h1 className="product__title">Bó hoa sinh nhật cao cấp</h1>

        <p className="product__price">450.000đ</p>

        <p className="product__desc">
          Bó hoa sinh nhật được thiết kế tinh tế,
          phù hợp làm quà tặng cho người thân,
          bạn bè trong những dịp đặc biệt.
        </p>

        <div className="product__qty">
          <button>-</button>
          <span>1</span>
          <button>+</button>
        </div>

        <div className="product__actions">
          <button
            className="product__add"
            onClick={onAddToCart}
          >
            Thêm vào giỏ hàng
          </button>

          <button
            className="product__buy"
            onClick={onAddToCart}
          >
            Đặt mua nhanh
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
