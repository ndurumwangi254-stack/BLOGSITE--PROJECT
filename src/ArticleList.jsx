import Article from './Article.jsx'

function ArticleList({ articles }) {
  return (
    <section className="article-list-section">
      <div className="list-header">
        <h2>Latest Articles</h2>
        <p>Read the latest posts from the blog.</p>
      </div>
      <div className="article-grid">
        {articles.map((article) => (
          <Article key={article.id} {...article} />
        ))}
      </div>
    </section>
  )
}

export default ArticleList
