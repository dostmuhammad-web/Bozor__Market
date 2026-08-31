import './Footer.css';
export default function Footer(){
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="f-brand"><h3>BOZOR</h3><p>Milliy marketplace — zamonaviy, tez, ishonchli. Minglab mahsulotlar bir joyda, 1 kunda yetkazish.</p><div className="f-pay">💳 Humo · Uzcard · Visa · Payme · Click</div></div>
        <div><h4>Xaridorlarga</h4><a>Yetkazib berish</a><a>To‘lov turlari</a><a>Qaytarish 15 kun</a><a>Yordam markazi</a></div>
        <div><h4>Hamkorlarga</h4><a>Sotuvchi bo‘lish</a><a>Topshirish punkti ochish</a><a>Brendlar</a></div>
        <div><h4>Aloqa</h4><p>📞 +998 71 123-45-67<br/>✉️ hello@bozor.uz<br/>📍 Toshkent, Amir Temur 108</p></div>
      </div>
      <div className="container footer-bottom">© 2026 BOZOR market • Barcha huquqlar himoyalangan • Chiroyli, tez va xavfsiz xarid</div>
    </footer>
  );
}
