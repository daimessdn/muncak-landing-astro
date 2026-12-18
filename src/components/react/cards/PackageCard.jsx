export default function PackageCard({
  slug,
  title,
  image,
  description,
  priceBefore,
  priceAfter,
  duration = "2 Hari 1 Malam",
}) {
  const detailUrl = slug ? `/tours/${slug}` : "/tours";

  return (
    <div className="product-col">
      <a href={detailUrl}>
        <img className="product-image" src={image} alt={title} />
      </a>

      <h3 className="product-title">
        <a href={detailUrl}>{title}</a>
      </h3>

      <div className="badge-row">
        <span className="badge-primary">
          <img src="/assets/svg/bed.svg" alt="Penginapan" />
          Termasuk Penginapan
        </span>

        <span className="badge-primary">
          <img src="/assets/svg/duration.svg" alt="Durasi Wisata" />
          {duration}
        </span>

        <span className="badge-primary">
          <img src="/assets/svg/discount.svg" alt="Diskon" />
          Lagi Diskon
        </span>
      </div>

      <p className="product-body">{description}</p>

      <div className="price-row">
        <div className="price-col">
          <span className="price-before">{priceBefore}</span>
          <span className="price-after">{priceAfter}</span>
        </div>

        <a href={detailUrl} className="btn-primary">
          Pesan
        </a>
      </div>
    </div>
  );
}
