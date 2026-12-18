import { featuredArticles } from "../../../data/articles.js";

export default function FeaturedArticles() {
  const { main, secondary } = featuredArticles;

  return (
    <section id="featured-articles">
      <h2 className="mb-1">Artikel</h2>

      <p className="mb-2">
        Banyak hal yang bisa kamu ketahui tentang puncak, promosi, serta tips
        pergi ke Puncak.
      </p>

      <div className="article-container-1 mb-2">
        <div className="article-main">
          <img
            className="article-main-image"
            src={main.image}
            alt={`${main.title} - Artikel Muncak`}
          />

          <div className="overlay">
            <h2 className="article-title">
              <a href={main.href}>{main.title}</a>
            </h2>

            <div className="authors">
              <img
                src={main.authorAvatar}
                alt={`Artikel oleh ${main.author}`}
              />

              <div className="author-group">
                <span className="author-name">{main.author}</span>
                <span className="article-date">{main.date}</span>
              </div>
            </div>
          </div>
        </div>

        {secondary.map((item) => (
          <div key={item.className} className={item.className}>
            <h2 className="article-title">
              <a href={item.href}>{item.title}</a>
            </h2>

            <div className="authors">
              <img
                src={item.authorAvatar}
                alt={`Artikel oleh ${item.author}`}
              />

              <div className="author-group">
                <span className="author-name">{item.author}</span>
                <span className="article-date">{item.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
