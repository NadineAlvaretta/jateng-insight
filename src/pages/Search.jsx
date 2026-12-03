import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { articles } from '../data/articles';
import { categories } from '../data/categories';
import ArticleCard from '../components/articles/ArticleCard';
import Pagination from '../components/common/Pagination';

export default function Search() {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState('Semua');
  const [sort, setSort] = useState('Terbaru');
  const [page, setPage] = useState(1);
  const query = params.get('q') || '';
  const results = useMemo(() => {
    let r = articles.filter((a) => {
      const hay = [a.title, a.excerpt, a.category, a.region, ...a.tags].join(' ').toLowerCase();
      return hay.includes(query.toLowerCase()) && (category === 'Semua' || a.category === category);
    });
    r =
      sort === 'A–Z'
        ? [...r].sort((a, b) => a.title.localeCompare(b.title))
        : [...r].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    return r;
  }, [query, category, sort]);
  const perPage = 9,
    totalPages = Math.ceil(results.length / perPage),
    visible = results.slice((page - 1) * perPage, page * perPage);
  const submit = (e) => {
    e.preventDefault();
    setPage(1);
  };
  const updateQuery = (e) => {
    setParams(e.target.value ? { q: e.target.value } : {}, { replace: true });
    setPage(1);
  };
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Pencarian Editorial</span>
          <h1>Hasil Pencarian</h1>
          <p>
            {query ? `Menampilkan hasil untuk “${query}”` : 'Cari cerita dari seluruh Jawa Tengah.'}
          </p>
        </div>
      </section>
      <section className="section container">
        <form className="search-result-form" onSubmit={submit}>
          <label>
            <SearchIcon size={18} />
            <input value={query} onChange={updateQuery} placeholder="Cari artikel..." />
          </label>
          <button className="btn btn-primary">Cari</button>
        </form>
        <div className="search-summary">
          <strong>{results.length} hasil</strong>
          <div>
            <select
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
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option>Terbaru</option>
              <option>A–Z</option>
            </select>
          </div>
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
            <div className="empty-ornament" />
            <h2>Tidak ada hasil</h2>
            <p>Gunakan kata kunci lain atau pilih kategori yang berbeda.</p>
          </div>
        )}
      </section>
    </>
  );
}
