import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Bookmark, Share2, Clock } from 'lucide-react';
import { articles } from '../data/articles';
import Breadcrumb from '../components/common/Breadcrumb';
import ArticleCard from '../components/articles/ArticleCard';

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);
  const [savedArticles, setSavedArticles] = useState(() =>
    JSON.parse(localStorage.getItem('jateng-bookmarks') || '[]'),
  );
  const [progress, setProgress] = useState(0);
  const saved = article ? savedArticles.includes(article.id) : false;
  useEffect(() => {
    if (!article) return;
    const onScroll = () => {
      const body = document.querySelector('.article-body');
      if (!body) return;
      const bodyTop = body.getBoundingClientRect().top + window.scrollY;
      const readDistance = window.scrollY + window.innerHeight * 0.25 - bodyTop;
      const pct = Math.max(0, Math.min(100, (readDistance / body.scrollHeight) * 100));
      setProgress(pct);
    };
    window.addEventListener('scroll', onScroll);
    document.title = `${article.title} — JATENG INSIGHT`;
    return () => window.removeEventListener('scroll', onScroll);
  }, [article]);
  if (!article) return <NotFoundArticle />;
  const toggle = () => {
    const next = saved
      ? savedArticles.filter((id) => id !== article.id)
      : [...savedArticles, article.id];
    localStorage.setItem('jateng-bookmarks', JSON.stringify(next));
    setSavedArticles(next);
  };
  const share = async () => {
    if (navigator.share)
      await navigator.share({ title: article.title, text: article.excerpt, url: location.href });
    else await navigator.clipboard.writeText(location.href);
  };
  const related = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);
  return (
    <>
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <article>
        <header className="article-header container">
          <Breadcrumb
            items={[
              {
                label: article.category,
                to: `/kategori/${article.category.toLowerCase().replaceAll(' & ', '-').replaceAll(' ', '-')}`,
              },
              { label: article.title },
            ]}
          />
          <span className="category-badge">{article.category}</span>
          <h1>{article.title}</h1>
          <p className="article-dek">{article.excerpt}</p>
          <div className="article-meta">
            <div className="author-avatar">{article.author.charAt(0)}</div>
            <div>
              <strong>{article.author}</strong>
              <span>
                {new Date(article.publishedAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}{' '}
                · <Clock size={12} /> {article.readingTime} menit baca
              </span>
            </div>
            <div className="article-actions">
              <button className={saved ? 'active' : ''} onClick={toggle}>
                <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Tersimpan' : 'Simpan'}
              </button>
              <button onClick={share}>
                <Share2 size={17} />
                Bagikan
              </button>
            </div>
          </div>
        </header>
        <div className="article-feature container">
          <img src={article.featuredImage} alt={article.title} />
          <p>{article.imageCaption}</p>
        </div>
        <div className="article-layout container">
          <aside className="toc">
            <h3>Daftar Isi</h3>
            {article.content
              .filter((b) => b.type === 'heading')
              .map((b, i) => (
                <a key={i} href={`#bagian-${i + 1}`}>
                  {b.text}
                </a>
              ))}
          </aside>
          <div className="article-body">
            {article.content.map((block, i) => {
              if (block.type === 'heading')
                return (
                  <h2 id={`bagian-${i + 1}`} key={i}>
                    {block.text}
                  </h2>
                );
              if (block.type === 'quote') return <blockquote key={i}>{block.text}</blockquote>;
              if (block.type === 'image')
                return (
                  <figure key={i}>
                    <img src={block.src} alt={block.caption} />
                    <figcaption>{block.caption}</figcaption>
                  </figure>
                );
              return <p key={i}>{block.text}</p>;
            })}
            {article.references.length > 0 && (
              <section className="references">
                <h2>Referensi</h2>
                {article.references.map((reference, index) => (
                  <a key={index} href={reference.url} target="_blank" rel="noreferrer">
                    {index + 1}. {reference.title}
                  </a>
                ))}
              </section>
            )}
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Cerita Lainnya</span>
              <h2>Artikel Terkait</h2>
            </div>
          </div>
          <div className="articles-grid">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
function NotFoundArticle() {
  return (
    <section className="empty-state">
      <h1>Artikel tidak ditemukan</h1>
      <Link className="btn btn-primary" to="/jelajah">
        Kembali ke Jelajah
      </Link>
    </section>
  );
}
