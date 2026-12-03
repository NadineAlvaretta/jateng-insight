import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';

export default function ArticleCard({ article, compact = false }) {
  return (
    <article className={`article-card ${compact ? 'compact-card' : ''}`}>
      <Link to={`/artikel/${article.slug}`} className="card-image-wrap">
        <img src={article.featuredImage} alt={article.title} />
        <span className="category-badge">{article.category}</span>
      </Link>
      <div className="card-body">
        <h3>
          <Link to={`/artikel/${article.slug}`}>{article.title}</Link>
        </h3>
        <p>{article.excerpt}</p>
        <div className="metadata">
          <span>
            {new Date(article.publishedAt).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </span>
          <span>
            <Clock size={12} />
            {article.readingTime} menit
          </span>
        </div>
      </div>
    </article>
  );
}
