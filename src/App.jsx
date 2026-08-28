import { useCallback, useEffect, useState } from 'react';
import './App.css';

import Header from './components/Header';
import NewsForm from './components/NewsForm';
import NewsCard from './components/NewsCard';

function App() {
  const [category, setCategory] = useState('general');
  const [search, setSearch] = useState('');
  const [articles, setArticles] = useState([]);

  const sendRequest = useCallback(async (url) => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Что-то пошло не так. Статус: ${response.status}`);
      }

      const data = await response.json();
      setArticles(data.articles ?? []);
    } catch (error) {
      console.error(error.message);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    sendRequest(`/.netlify/functions/news?category=${category}`);
  }, [category, sendRequest]);

  function handleSubmit(e) {
    e.preventDefault();

    sendRequest(`/.netlify/functions/news?q=${encodeURIComponent(search)}`);

    setSearch('');
  }

  return (
    <>
      <Header />

      <section className="main">
        <NewsForm
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
          handleSubmit={handleSubmit}
        />

        <div className="main__content">
          {articles.map((item) => (
            <NewsCard key={item.url} article={item} />
          ))}
        </div>
      </section>
    </>
  );
}

export default App;
