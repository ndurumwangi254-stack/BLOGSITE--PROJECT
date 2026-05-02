import './App.css'
import blog from './blog.js'
import Header from './Header.jsx'
import About from './About.jsx'
import ArticleList from './ArticleList.jsx'

function App() {
  return (
    <main className="blog-shell">
      <Header author={blog.author} title={blog.title} subtitle={blog.subtitle} />
      <About about={blog.about} contact={blog.contact} />
      <ArticleList articles={blog.articles} />
    </main>
  )
}

export default App
