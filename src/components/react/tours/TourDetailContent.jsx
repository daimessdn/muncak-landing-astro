import { useState } from "react";

const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function TourDetailContent({ pkg }) {
  const [departureDate, setDepartureDate] = useState("");
  const [paxCount, setPaxCount] = useState(2);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const safePax = Math.max(1, Number(paxCount) || 1);
  const totalPrice = pkg.priceNumber * safePax;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="tour-detail">
      <div className="row">
        <div className="col">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="tour-detail-image mb-1-half"
          />

          <h2 className="mb-1">{pkg.title}</h2>

          <div className="badge-row mb-1-half">
            <span className="badge-primary">
              <img src="/assets/svg/bed.svg" alt="Penginapan" />
              Termasuk Penginapan
            </span>

            <span className="badge-primary">
              <img src="/assets/svg/duration.svg" alt="Durasi Wisata" />
              {pkg.duration}
            </span>

            {pkg.isDiscount && (
              <span className="badge-primary">
                <img src="/assets/svg/discount.svg" alt="Diskon" />
                Lagi Diskon
              </span>
            )}
          </div>

          <p className="mb-2">{pkg.fullDescription || pkg.description}</p>

          <div className="mb-2">
            <h3 className="mb-1">Fasilitas Termasuk</h3>
            <ul className="tour-detail-list">
              {pkg.facilities?.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-1">Rencana Perjalanan (Itinerary)</h3>
            <div className="tour-itinerary-list">
              {pkg.itinerary?.map((step, idx) => (
                <div key={idx} className="tour-itinerary-item">
                  <p className="bold mb-half">{step.day}</p>
                  <p>{step.activities}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-a-third">
          <div className="tour-booking-card">
            <div className="mb-1-half">
              <span className="price-before">{pkg.priceBefore}</span>
              <p className="price-after">{pkg.priceAfter}</p>
            </div>

            <h3 className="mb-1">Pesan Paket Ini</h3>

            {isSubmitted && (
              <p className="mb-1-half bold">
                Pesanan atas nama {customerName} untuk {pkg.title} ({safePax}{" "}
                pax) berhasil dikirim! Tim Muncak akan segera menghubungi kamu.
              </p>
            )}

            <form id="tourBookingForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="departureDate">Tanggal Keberangkatan</label>
                <input
                  type="date"
                  className="form-control"
                  id="departureDate"
                  name="departureDate"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="paxCount">Jumlah Peserta (Pax)</label>
                <input
                  type="number"
                  className="form-control"
                  id="paxCount"
                  name="paxCount"
                  min="1"
                  value={paxCount}
                  onChange={(e) => setPaxCount(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerName">Nama Pemesan</label>
                <input
                  type="text"
                  className="form-control"
                  id="customerName"
                  name="customerName"
                  placeholder="Masukkan nama lengkap"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerEmail">Alamat Email</label>
                <input
                  type="email"
                  className="form-control"
                  id="customerEmail"
                  name="customerEmail"
                  placeholder="contoh@email.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerPhone">Nomor WhatsApp</label>
                <div className="form-input-group tour-phone-group">
                  <span className="label-group-start">+62</span>
                  <input
                    type="tel"
                    className="form-control"
                    id="customerPhone"
                    name="customerPhone"
                    placeholder="81234567890"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes">Catatan Tambahan (Opsional)</label>
                <textarea
                  className="form-control"
                  id="notes"
                  name="notes"
                  rows="3"
                  placeholder="Titik jemput, request kamar, dll."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                ></textarea>
              </div>

              <div className="tour-summary-total mb-1-half">
                <p className="bold">Estimasi Total ({safePax} Pax)</p>
                <p className="tour-total-price">{formatRupiah(totalPrice)}</p>
              </div>

              <div className="button-group">
                <button type="submit" className="btn-primary">
                  Pesan Sekarang
                </button>
                <a href="/tours" className="btn-outline-primary">
                  Kembali
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
