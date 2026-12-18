export default function ArticleHeader({ title, author, date, slug }) {
  const currentHref = slug ? `/articles/${slug}` : "/articles";

  return (
    <section id="article-head" className="mb-3">
      <div className="overlay">
        <div className="container">
          <aside className="breadcrumbs">
            <a href="/">Beranda</a>
            <img src="/assets/svg/breadcrumb-next.svg" alt="Breadcrumb Next" />
            <a href="/articles">Artikel</a>
            <img src="/assets/svg/breadcrumb-next.svg" alt="Breadcrumb Next" />
            <a href={currentHref}>{title}</a>
          </aside>

          <div>
            <h1 className="mb-2">{title}</h1>

            <p>
              <span>{author}</span>
              {" \u2022 "}
              <span>{date}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
