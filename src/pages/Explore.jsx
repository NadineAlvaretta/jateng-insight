import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { articles } from '../data/articles';
import { categories } from '../data/categories';
import { regions } from '../data/regions';
import ArticleCard from '../components/articles/ArticleCard';
import Breadcrumb from '../components/common/Breadcrumb';
import Pagination from '../components/common/Pagination';

export default function Explore() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [region, setRegion] = useState('Semua');
  const [sort, setSort] = useState('Terbaru');
  const [page, setPage] = useState(1);
  const perPage = 9;
  const filtered = useMemo(() => {
    let items = articles.filter((a) => {
      const hay = [a.title, a.excerpt, a.category, a.region, ...a.tags].join(' ').toLowerCase();
      return (
        (!query || hay.includes(query.toLowerCase())) &&
        (category === 'Semua' || a.category === category) &&
        (region === 'Semua' || a.region === region)
      );
    });
    if (sort === 'Terlama')
      items = [...items].sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
    else if (sort === 'A–Z') items = [...items].sort((a, b) => a.title.localeCompare(b.title));
    else items = [...items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    return items;
  }, [query, category, region, sort]);
  const totalPages = Math.ceil(filtered.length / perPage);
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  const reset = () => {
    setQuery('');
    setCategory('Semua');
    setRegion('Semua');
    setSort('Terbaru');
    setPage(1);
  };
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Jelajahi Cerita' }]} />
          <span className="eyebrow">Jelajah Editorial</span>
          <h1>Jelajahi Cerita</h1>
          <p>Temukan berbagai cerita, informasi, dan pengetahuan menarik tentang Jawa Tengah.</p>
        </div>
      </section>
      <section className="section container">
        <div className="explore-toolbar">
          <label className="search-field">
            <Search size={18} />
            <span className="sr-only">Cari artikel</span>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Cari artikel yang ingin kamu baca..."
            />
          </label>
          <select
            aria-label="Filter kategori"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          >
            <option>Semua</option>
            {categories.map((c) => (
              <option key={c.id}>{c.name}</option>
            ))}
          </select>
          <select
            aria-label="Filter daerah"
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setPage(1);
            }}
          >
            <option>Semua</option>
            {regions.map((r) => (
              <option key={r.id}>{r.name}</option>
            ))}
          </select>
          <select
            aria-label="Urutkan"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option>Terbaru</option>
            <option>Terlama</option>
            <option>A–Z</option>
          </select>
        </div>
        {visible.length ? (
          <>
            <div className="articles-grid">
              {visible.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
            <Pagination
              page={page}
              totalPages={totalPages}
              onChange={(n) => {
                setPage(n);
                window.scrollTo({ top: 600, behavior: 'smooth' });
              }}
            />
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-ornament" />
            <h2>Cerita tidak ditemukan</h2>
            <p>Coba kata kunci atau ubah pilihan filter.</p>
            <button className="btn btn-primary" onClick={reset}>
              Reset Filter
            </button>
          </div>
        )}
      </section>
    </>
  );
}
