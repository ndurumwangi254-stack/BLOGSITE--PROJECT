function Article({ title, date, summary }) {
  return (
    <article className="article-card">
      <div className="article-heading">
        <h3>{title}</h3>
        <time dateTime={date}>{date}</time>
      </div>
      <p>{summary}</p>
    </article>
  )
}

export default Article
