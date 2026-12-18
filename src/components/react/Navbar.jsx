export default function Navbar({ onToggleMenu, isMenuOpen }) {
  return (
    <nav>
      <div className="container">
        <a href="/">
          <img src="/assets/svg/logo.svg" alt="Muncak" id="brand" />
        </a>

        <ul className="nav">
          <li className="nav-item">
            <a href="/" className="nav-link">
              Beranda
            </a>
          </li>
          <li className="nav-item">
            <a href="/tours" className="nav-link">
              Paket Wisata
            </a>
          </li>
          <li className="nav-item">
            <a href="/articles" className="nav-link">
              Artikel
            </a>
          </li>
          <li className="nav-item">
            <a href="/contact" className="nav-link">
              Hubungi Kami
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="btn-primary"
          id="navMenu"
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          onClick={onToggleMenu}
        >
          <img src="/assets/svg/menu.svg" alt="Menu" />
        </button>
      </div>
    </nav>
  );
}
