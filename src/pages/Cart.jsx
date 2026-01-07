import "../styles/cart.css";

function Cart() {
  return (
    <div className="cart">
      <h1 className="cart__ttl">Giỏ hàng</h1>

      <div className="cart__con">
        <table className="cart__tbl">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="cart__product">
                <img
                  src="https://flowercorner.b-cdn.net/image/cache/catalog/products/APR_2024/hat-nang-am-1.jpg.webp"
                  alt="Hoa"
                  width="50"
                />
                <span>Hoa sinh nhật cao cấp</span>
              </td>
              <td>450.000đ</td>
              <td>
                <div className="cart__qty">
                  <button>-</button>
                  <span>1</span>
                  <button>+</button>
                </div>
              </td>
              <td>450.000đ</td>
              <td className="cart__rm">✕</td>
            </tr>
          </tbody>
        </table>

        <div className="cart__sum">
          <div className="cart__total">
            <span>Tổng tiền</span>
            <strong>450.000đ</strong>
          </div>

          <button className="cart__pay">
            Tiến hành thanh toán
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
