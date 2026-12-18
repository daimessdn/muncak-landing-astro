export default function TourFilter({ filters, onChange, onApply, onReset }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onApply();
  };

  const handleReset = (e) => {
    e.preventDefault();
    onReset();
  };

  return (
    <form onSubmit={handleSubmit} onReset={handleReset}>
      <div className="form-group">
        <label htmlFor="sort">Urutkan berdasarkan</label>
        <select
          className="form-control"
          name="sort"
          id="sort"
          value={filters.sort}
          onChange={(e) => onChange("sort", e.target.value)}
        >
          <option value="lowPrice">Harga Terendah</option>
          <option value="highPrice">Harga Tertinggi</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="discountOnly">
          <input
            className="form-control"
            type="checkbox"
            name="discountOnly"
            id="discountOnly"
            checked={filters.discountOnly}
            onChange={(e) => onChange("discountOnly", e.target.checked)}
          />{" "}
          Sedang diskon
        </label>
      </div>

      <div className="form-group">
        <label>Jenis paket wisata</label>

        <label htmlFor="openTrip">
          <input
            type="radio"
            name="tourType"
            id="openTrip"
            className="form-control"
            value="openTrip"
            checked={filters.tourType === "openTrip"}
            onChange={(e) => onChange("tourType", e.target.value)}
          />{" "}
          Open Trip
        </label>

        <label htmlFor="privateTrip">
          <input
            type="radio"
            name="tourType"
            id="privateTrip"
            className="form-control"
            value="privateTrip"
            checked={filters.tourType === "privateTrip"}
            onChange={(e) => onChange("tourType", e.target.value)}
          />{" "}
          Private Trip
        </label>

        <label htmlFor="studyTour">
          <input
            type="radio"
            name="tourType"
            id="studyTour"
            className="form-control"
            value="studyTour"
            checked={filters.tourType === "studyTour"}
            onChange={(e) => onChange("tourType", e.target.value)}
          />{" "}
          Study Tour
        </label>
      </div>

      <div className="form-group">
        <label htmlFor="minPrice">Harga minimum</label>
        <div className="form-input-group">
          <span className="label-group-start">Rp</span>
          <input
            type="number"
            className="form-control"
            id="minPrice"
            name="minPrice"
            value={filters.minPrice}
            onChange={(e) => onChange("minPrice", e.target.value)}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="maxPrice">Harga maksimum</label>
        <div className="form-input-group">
          <span className="label-group-start">Rp</span>
          <input
            type="number"
            className="form-control"
            id="maxPrice"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={(e) => onChange("maxPrice", e.target.value)}
          />
        </div>
      </div>

      <div className="button-group">
        <button type="submit" className="btn-primary">
          Terapkan
        </button>
        <button type="reset" className="btn-outline-primary">
          Reset Filter
        </button>
      </div>
    </form>
  );
}
