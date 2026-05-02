const blog = {
  author: 'Avery Green',
  title: "Avery's Notes", 
  subtitle: 'A personal blog on code, design, and creative workflow.',
  about: 'I’m a front-end developer and writer sharing stories about modern web development, creativity, and productivity.',
  contact: 'Follow along for short essays, helpful tips, and a few lessons learned from building interfaces.',
  articles: [
    {
      id: 1,
      title: 'Understanding Props in React',
      date: 'May 2, 2026',
      summary: 'Props help components stay reusable by receiving data from their parent and rendering it in a consistent way.',
    },
    {
      id: 2,
      title: 'How to Build a Component Tree',
      date: 'April 25, 2026',
      summary: 'Breaking your UI into small components makes your app easier to maintain and your data easier to pass around.',
    },
    {
      id: 3,
      title: 'Keep Your UI Static and Simple',
      date: 'April 18, 2026',
      summary: 'A static blog is a great way to practice React without worrying about fetching live data or complex state management.',
    },
  ],
}

export default blog
