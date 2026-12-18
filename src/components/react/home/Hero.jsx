export default function Hero() {
  return (
    <section className="jumbotron" id="homeJumbotron">
      <div className="overlay">
        <div className="container">
          <h1>Jalan-Jalan ke Puncak Jadi Nggak Ribet</h1>
          <p>
            Ada banyak paket wisata agar liburan kamu ke Puncak jadi lebih
            menyenangkan.
          </p>

          <a href="#recommended" className="btn-outline-primary rounded-full">
            <img
              src="/assets/svg/travel.svg"
              alt="Pesan paket Muncak sekarang"
            />
            Pesan Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}
