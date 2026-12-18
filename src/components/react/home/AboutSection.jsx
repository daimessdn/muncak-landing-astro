export default function AboutSection() {
  return (
    <section id="about">
      <h2 className="mb-1">Pilih Muncak untuk Jadi Teman Travel Kamu</h2>
      <p className="mb-2">
        Ingin liburan ke Puncak dengan harga terjangkau dan terjamin aman dan
        nyaman? Kamu bisa percayakan Muncak sebagai teman travel kamu.
      </p>

      <div id="about-row" className="row">
        <div className="col">
          <div className="overlay">
            <h3 className="mb-1">Banyak Paket Pilihan</h3>
            <p>
              Muncak punya banyak pilihan paket liburan yang bisa disesuaikan
              dengan kebutuhan liburan kamu. Tidak perlu pusing mengurus semua
              keperluan liburan. Tinggal pilih paket, pesan, dan langsung bisa
              liburan dengan nyaman.
            </p>
          </div>
        </div>

        <div className="col">
          <div className="overlay">
            <h3 className="mb-1">Layanan Terpercaya</h3>
            <p>
              Muncak mengutamakan kenyamanan dan kualitas dengan memilih dan
              bekerja dengan tenaga terpercaya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
