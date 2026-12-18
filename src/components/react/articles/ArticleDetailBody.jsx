export default function ArticleDetailBody({ paragraphs = [] }) {
  return (
    <main className="main-with-breadcrumb">
      <div className="container">
        <section id="article-body">
          {paragraphs.map((text, index) => (
            <p key={index} className="mb-2">
              {text}
            </p>
          ))}
        </section>
      </div>
    </main>
  );
}
