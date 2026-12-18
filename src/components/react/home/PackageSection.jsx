import PackageCard from "../cards/PackageCard.jsx";
import { packages } from "../../../data/packages.js";

export default function PackagesSection() {
  return (
    <section id="recommended">
      <h2 className="mb-1">Pilih Paket Liburan Kamu</h2>

      <p className="mb-3">
        Ada banyak paket liburan yang bisa kamu pilih buat liburan ke Puncak.
        Tinggal pilih dan pesan paketnya, langsung jalan.
      </p>

      <div id="product-row">
        {packages.map((pkg) => (
          <PackageCard key={pkg.slug} {...pkg} />
        ))}
      </div>

      <div className="col-center">
        <a href="/tours" className="btn-outline-primary rounded-full">
          Pilih Paket Lainnya
        </a>
      </div>
    </section>
  );
}
