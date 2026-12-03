import { useParams, Link } from 'react-router-dom';
import { regions } from '../data/regions';
import { articles } from '../data/articles';
import Breadcrumb from '../components/common/Breadcrumb';
import ArticleCard from '../components/articles/ArticleCard';

export default function RegionDetail() {
  const { slug } = useParams();
  const index = regions.findIndex((r) => r.slug === slug);
  const region = regions[index];
  if (!region)
    return (
      <section className="empty-state">
        <h1>Daerah tidak ditemukan</h1>
      </section>
    );
  const related = articles.filter((a) => a.region === region.name).slice(0, 3);
  const prev = regions[(index - 1 + regions.length) % regions.length],
    next = regions[(index + 1) % regions.length];
  return (
    <>
      <section
        className="region-detail-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(53,34,24,.88),rgba(53,34,24,.15)),url(${region.image})`,
        }}
      >
        <div className="container">
          <Breadcrumb items={[{ label: 'Daerah', to: '/daerah' }, { label: region.name }]} />
          <span className="category-badge">{region.type}</span>
          <h1>{region.name}</h1>
          <p>{region.description}</p>
        </div>
      </section>
      <section className="section region-detail-layout container">
        <aside>
          <h3>Informasi Geografis</h3>
          <p>{region.geographicInfo}</p>
          <dl>
            <dt>Wilayah</dt>
            <dd>{region.type}</dd>
            <dt>Provinsi</dt>
            <dd>Jawa Tengah</dd>
          </dl>
        </aside>
        <div className="region-detail-content">
          <h2>Sejarah</h2>
          <p>{region.history}</p>
          <h2>Wisata</h2>
          <p>{region.tourism}</p>
          <h2>Kuliner</h2>
          <p>{region.culinary}</p>
          <h2>Budaya</h2>
          <p>{region.culture}</p>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section container">
          <div className="section-head">
            <h2>Cerita dari {region.name}</h2>
          </div>
          <div className="articles-grid">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}
      <nav className="region-nav container">
        <Link to={`/daerah/${prev.slug}`}>
          <small>Sebelumnya</small>
          <strong>{prev.name}</strong>
        </Link>
        <Link to={`/daerah/${next.slug}`}>
          <small>Berikutnya</small>
          <strong>{next.name}</strong>
        </Link>
      </nav>
    </>
  );
}
