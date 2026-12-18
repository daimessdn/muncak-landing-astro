import { useState } from "react";

const initialFormState = {
  fullName: "",
  email: "",
  phone: "",
  topic: "package",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(formData.fullName);
    setFormData(initialFormState);
  };

  const handleReset = (e) => {
    e.preventDefault();
    setFormData(initialFormState);
    setSubmittedName("");
  };

  return (
    <div className="row">
      <div className="col">
        {submittedName && (
          <p className="mb-1-half bold">
            Terima kasih, {submittedName}! Pesan kamu telah terkirim dan tim
            Muncak akan segera menghubungi kamu.
          </p>
        )}

        <form id="contactForm" onSubmit={handleSubmit} onReset={handleReset}>
          <div className="form-group">
            <label htmlFor="fullName">Nama Lengkap</label>
            <input
              type="text"
              className="form-control"
              id="fullName"
              name="fullName"
              placeholder="Masukkan nama lengkap kamu"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Alamat Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              placeholder="contoh@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Nomor WhatsApp / Telepon</label>
            <div className="form-input-group contact-phone-group">
              <span className="label-group-start">+62</span>
              <input
                type="tel"
                className="form-control"
                id="phone"
                name="phone"
                placeholder="81234567890"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="topic">Topik Pertanyaan</label>
            <select
              className="form-control"
              name="topic"
              id="topic"
              value={formData.topic}
              onChange={handleChange}
            >
              <option value="package">Pertanyaan Paket Wisata</option>
              <option value="custom">Request Custom Trip / Study Tour</option>
              <option value="booking">Kendala Pemesanan</option>
              <option value="other">Lainnya</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Pesan</label>
            <textarea
              className="form-control"
              id="message"
              name="message"
              rows="5"
              placeholder="Tulis detail kebutuhan liburan atau pertanyaan kamu..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="button-group">
            <button type="submit" className="btn-primary">
              Kirim Pesan
            </button>
            <button type="reset" className="btn-outline-primary">
              Reset
            </button>
          </div>
        </form>
      </div>

      <div className="col-a-third">
        <div className="contact-info-card">
          <h3 className="mb-1">Informasi Kontak</h3>
          <p className="mb-1-half">
            Tim layanan pelanggan Muncak siap membantu rencana liburan kamu
            setiap hari pukul 08.00 - 21.00 WIB.
          </p>

          <div className="contact-info-item mb-1">
            <p className="bold">Telepon / WhatsApp</p>
            <p>+62 812 3456 7890</p>
          </div>

          <div className="contact-info-item mb-1">
            <p className="bold">Email</p>
            <p>customer@muncakgunung.co.id</p>
          </div>

          <div className="contact-info-item">
            <p className="bold">Kantor Operasional</p>
            <p>Jl. Raya Puncak Gadog No. 88, Ciawi, Kab. Bogor, Jawa Barat</p>
          </div>
        </div>
      </div>
    </div>
  );
}
