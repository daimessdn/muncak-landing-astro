export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <p>
          <img
            className="mb-2 brand"
            style={{ display: "block" }}
            src="/assets/svg/logo.svg"
            alt="Logo Muncak"
          />
        </p>

        <div className="row mb-2">
          <div className="col">
            <p className="mb-half bold">Hubungi Kami</p>
            <p className="mb-half">+62 812 3456 7890</p>
            <p className="mb-half">customer@muncakgunung.co.id</p>
          </div>

          <div className="col">
            <p className="mb-half bold">Media Sosial</p>

            <span>
              <a href="#">
                <img src="/assets/svg/facebook.svg" alt="Facebook Muncak" />
              </a>
              <a href="#">
                <img src="/assets/svg/instagram.svg" alt="Instagram Muncak" />
              </a>
              <a href="#">
                <img src="/assets/svg/x.svg" alt="X Muncak" />
              </a>
              <a href="#">
                <img src="/assets/svg/tiktok.svg" alt="TikTok Muncak" />
              </a>
            </span>
          </div>
        </div>

        <p>© 2024 PT Naik-Naik Kemuncak Gunung</p>
      </div>
    </footer>
  );
}
