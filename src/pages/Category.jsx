import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { articles } from '../data/articles';
import ArticleCard from '../components/articles/ArticleCard';
import Breadcrumb from '../components/common/Breadcrumb';
import Pagination from '../components/common/Pagination';

export default function Category() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('Terbaru');
  const matches = useMemo(() => {
    if (!category) return [];
    let items = articles.filter((a) => a.category === category.name);
    if (!items.length && category.name === 'Daerah')
      items = articles.filter((a) => a.category === 'Daerah');
    return sort === 'Terlama'
      ? [...items].sort((a, b) => a.publishedAt.localeCompare(b.publishedAt))
      : [...items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }, [category, sort]);
  if (!category) return <NotFoundInline />;
  const perPage = 6,
    totalPages = Math.ceil(matches.length / perPage);
  const visible = matches.slice((page - 1) * perPage, page * perPage);
  return (
    <>
      <section
        className="category-page-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(53,34,24,.92),rgba(53,34,24,.35)),url(${category.coverImage})`,
        }}
      >
        <div className="container">
          <Breadcrumb items={[{ label: category.name }]} />
          <span className="eyebrow light-eyebrow">Kategori</span>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </div>
      </section>
      <section className="section container">
        <div className="category-toolbar">
          <span>
            <strong>{matches.length}</strong> cerita
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Urutkan artikel"
          >
            <option>Terbaru</option>
            <option>Terlama</option>
          </select>
        </div>
        {visible.length ? (
          <>
            <div className="articles-grid">
              {visible.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </>
        ) : (
          <div className="empty-state">
            <h2>Belum ada cerita</h2>
            <p>Kategori ini akan terus kami lengkapi dengan cerita baru.</p>
          </div>
        )}
        <div className="related-categories">
          <span>Kategori terkait</span>
          {categories
            .filter((c) => c.id !== category.id)
            .slice(0, 4)
            .map((c) => (
              <Link key={c.id} to={c.slug === 'daerah' ? '/daerah' : `/kategori/${c.slug}`}>
                {c.name}
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}
function NotFoundInline() {
  return (
    <section className="empty-state">
      <h1>Kategori tidak ditemukan</h1>
    </section>
  );
}
