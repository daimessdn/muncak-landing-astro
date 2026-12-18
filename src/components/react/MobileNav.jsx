export default function MobileNav({ isOpen, onClose }) {
  return (
    <nav id="mobileNav" className={isOpen ? "nav-open" : ""}>
      <ul className="nav">
        <li className="nav-item">
          <a href="/" className="nav-link" onClick={onClose}>
            Beranda
          </a>
        </li>
        <li className="nav-item">
          <a href="/tours" className="nav-link" onClick={onClose}>
            Paket Wisata
          </a>
        </li>
        <li className="nav-item">
          <a href="/articles" className="nav-link" onClick={onClose}>
            Artikel
          </a>
        </li>
        <li className="nav-item">
          <a href="/contact" className="nav-link" onClick={onClose}>
            Hubungi Kami
          </a>
        </li>
      </ul>
    </nav>
  );
}
