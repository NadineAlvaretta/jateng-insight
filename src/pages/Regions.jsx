import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { regions } from '../data/regions';
import Breadcrumb from '../components/common/Breadcrumb';

export default function Regions() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('A–Z');
  const list = useMemo(() => {
    let r = regions.filter((x) => x.name.toLowerCase().includes(query.toLowerCase()));
    return sort === 'A–Z' ? r : [...r].sort((a, b) => b.name.localeCompare(a.name));
  }, [query, sort]);
  return (
    <>
      <section className="page-hero region-page-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Jelajahi Daerah' }]} />
          <span className="eyebrow">Direktori Wilayah</span>
          <h1>Jelajahi 35 Daerah</h1>
          <p>Kenali kabupaten dan kota yang membentuk identitas Jawa Tengah.</p>
        </div>
      </section>
      <section className="section container">
        <div className="explore-toolbar region-toolbar">
          <label className="search-field">
            <Search size={18} />
            <span className="sr-only">Cari wilayah</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama wilayah..."
            />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option>A–Z</option>
            <option>Z–A</option>
          </select>
        </div>
        <div className="regions-layout">
          <figure className="region-map-card region-map-photo">
            <img
              src="/images/peta-jateng.jpg"
              alt="Peta Provinsi Jawa Tengah yang menunjukkan wilayah kabupaten dan kota"
            />
            <figcaption>Peta wilayah Provinsi Jawa Tengah.</figcaption>
          </figure>
          <div className="region-grid">
            {list.map((r) => (
              <Link className="region-card" key={r.id} to={`/daerah/${r.slug}`}>
                <img src={r.image} alt={r.name} />
                <div>
                  <small>{r.type}</small>
                  <h3>{r.name}</h3>
                  <p>{r.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
