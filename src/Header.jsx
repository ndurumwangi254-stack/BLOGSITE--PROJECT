function Header({ author, title, subtitle }) {
  return (
    <header className="site-header">
      <p className="eyebrow">Blog by {author}</p>
      <h1>{title}</h1>
      <p className="subtitle">{subtitle}</p>
    </header>
  )
}

export default Header
