function NewsCard({ article }) {
  return (
    <div
      className="card"
      style={
        article.urlToImage
          ? {
              background: `url(${article.urlToImage}) center center/cover no-repeat`,
            }
          : {}
      }
    >
      {!article.urlToImage && (
        <h3 className="card__warning">Image not found</h3>
      )}

      <div className="card__text">
        <div className="card__title">{article.title}</div>

        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="card__link"
        >
          more
        </a>
      </div>
    </div>
  );
}

export default NewsCard;
