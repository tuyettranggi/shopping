import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="f-inner">
        <div className="f-inner__block">
          <h4>Chính sách công ty</h4>
          <a href="#">Hình thức đặt hàng</a>
          <a href="#">Hình thức thanh toán</a>
          <a href="#">Phương thức vận chuyển</a>
          <a href="#">Chính sách đổi trả hàng</a>
          <a href="#">Hướng dẫn đặt hàng</a>
        </div>

        <div className="f-inner__block">
          <h4>Hotline liên hệ</h4>
          <p className="f-inner__phone">📞 0999 999 999</p>
          <p>(Tất cả các ngày trong tuần)</p>

          <h4>Kết nối với chúng tôi</h4>
          <div className="f-inner__social">
            <span>🔵</span>
            <span>📸</span>
            <span>✉️</span>
            <span>📞</span>
            <span>in</span>
          </div>
        </div>

        <div className="f-inner__block">
          <h4>Cửa hàng hoa Flora</h4>
          <p><strong>Trụ sở Tp. HCM</strong></p>
          <p>Thành phố Hồ Chí Minh</p>
          <p className="f-inner__open">Giờ mở cửa: 24/24 tất cả các ngày</p>

          <h4>Chấp nhận thanh toán</h4>
          <div className="f-inner__pay">
            <span>💵</span>
            <span>🏧</span>
            <span>VISA</span>
            <span>Master</span>
            <span>PayPal</span>
          </div>
        </div>

      </div>

      <div className="f-inner__btm">
        Copyright 2025 © Cửa hàng hoa Flora
      </div>
    </footer>
  );
}

export default Footer;
