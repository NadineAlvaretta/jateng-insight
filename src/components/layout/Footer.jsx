import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { categories } from '../../data/categories';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-grid container">
          <div>
            <Link className="brand footer-brand" to="/">
              <span>JATENG</span>
            </Link>
            <p>
              Platform editorial untuk mengenal sejarah, budaya, kuliner, dan keunikan Jawa Tengah.
            </p>
          </div>
          <div>
            <h3>Navigasi</h3>
            <Link to="/">Beranda</Link>
            <Link to="/jelajah">Jelajahi</Link>
            <Link to="/daerah">Daerah</Link>
            <Link to="/tentang">Tentang Kami</Link>
          </div>
          <div>
            <h3>Kategori</h3>
            {categories.slice(0, 6).map((c) => (
              <Link key={c.id} to={`/kategori/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-bottom container">
          <span>© 2026 JATENG INSIGHT. Seluruh hak cipta.</span>
          <span>Discover the Stories, Culture, and Wonders of Central Java.</span>
        </div>
      </footer>
      <button
        className="back-top"
        aria-label="Kembali ke atas"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
