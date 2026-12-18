export default function ArticleFilter({
  category,
  sort,
  searchQuery,
  onCategoryChange,
  onSortChange,
  onSearchQueryChange,
  onSearchSubmit,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="category">Pilih Kategori Artikel</label>

          <select
            className="form-control"
            name="category"
            id="category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="all">Semua Kategori</option>
            <option value="promo">Promo</option>
            <option value="information">Informasi</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="sort">Urutkan artikel berdasarkan</label>

          <select
            className="form-control"
            name="sort"
            id="sort"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="newest">Artikel terbaru</option>
            <option value="oldest">Artikel terlama</option>
          </select>
        </div>
      </form>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="search">Cari artikel</label>

          <div className="form-input-group">
            <input
              type="text"
              className="form-control"
              id="search"
              name="search"
              placeholder="Cari judul artikel"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
            />
            <button type="submit" className="label-group-end">
              Cari
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
