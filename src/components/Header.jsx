import "../styles/header.css";
import { Link } from "react-router-dom";


function Header({ cartCount }) {
  return (
    <header className="header">
      <div class="h-inner">
        <div className="h-inner__logo"><Link to="/"><img src="./images/logo.png" width="100" alt="Cửa hàng hoa Flora" /></Link></div>

        <div className="h-inner__right">
          <input
            type="text"
            placeholder="Tìm hoa..."
            className="h-inner__search"
          />
          <span className="h-inner__phone">📞 0999 999 999</span>
          <div className="h-inner__cart"><Link to="/cart">🛒 {cartCount}</Link></div>
        </div>

        <nav className="h-inner__menu">
          <Link to="/birthday">Hoa Sinh Nhật</Link>
          <Link to="/opening">Hoa Khai Trương</Link>
          <Link to="/graduation">Hoa Tốt Nghiệp</Link>
          <Link to="/soap">Hoa Sáp</Link>
          <Link to="/event">Hoa Sự Kiện</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
