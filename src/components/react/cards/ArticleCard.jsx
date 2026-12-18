export default function ArticleCard({
  title,
  excerpt,
  image,
  author,
  authorAvatar,
  date,
  href = "/articles/detail",
}) {
  return (
    <div className="article-item">
      <img src={image} alt={title} className="article-image" />

      <div className="article-col">
        <div className="article-text">
          <h3>
            <a href={href}>{title}</a>
          </h3>
          <p>{excerpt}</p>
        </div>

        <div className="article-author">
          <div className="authors">
            <img src={authorAvatar} alt={`Artikel oleh ${author}`} />

            <div className="author-group">
              <span className="author-name">{author}</span>
              <span className="article-date">{date}</span>
            </div>
          </div>

          <a href={href} className="btn-primary">
            Baca Artikel
          </a>
        </div>
      </div>
    </div>
  );
}
