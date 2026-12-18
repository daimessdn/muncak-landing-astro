import { useMemo, useState } from "react";
import ArticleCard from "../cards/ArticleCard.jsx";
import ArticleFilter from "./ArticleFilter.jsx";
import { articlesList } from "../../../data/articles.js";

export default function ArticlesCatalog() {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [draftSearch, setDraftSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const filteredArticles = useMemo(() => {
    return articlesList
      .filter((article) => {
        if (category !== "all" && article.category !== category) {
          return false;
        }
        if (
          appliedSearch.trim() !== "" &&
          !article.title.toLowerCase().includes(appliedSearch.toLowerCase())
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const timeA = new Date(a.timestamp).getTime();
        const timeB = new Date(b.timestamp).getTime();
        return sort === "oldest" ? timeA - timeB : timeB - timeA;
      });
  }, [category, sort, appliedSearch]);

  return (
    <div className="row">
      <div className="col">
        {filteredArticles.length > 0 ? (
          <div id="articles-list">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        ) : (
          <p>Tidak ada artikel yang sesuai dengan pencarian atau filter.</p>
        )}
      </div>

      <div className="col-a-third">
        <ArticleFilter
          category={category}
          sort={sort}
          searchQuery={draftSearch}
          onCategoryChange={setCategory}
          onSortChange={setSort}
          onSearchQueryChange={(val) => {
            setDraftSearch(val);
            if (val === "") setAppliedSearch("");
          }}
          onSearchSubmit={() => setAppliedSearch(draftSearch)}
        />
      </div>
    </div>
  );
}
