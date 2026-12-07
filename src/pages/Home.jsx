import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, MapPinned } from 'lucide-react';
import { motion } from 'framer-motion';
import { articles } from '../data/articles';
import { categories } from '../data/categories';
import { funFacts } from '../data/funFacts';
import ArticleCard from '../components/articles/ArticleCard';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
};

export default function Home() {
  const [factIndex, setFactIndex] = useState(0);
  const featured = articles.filter((a) => a.featured);
  const fact = funFacts[factIndex];
  return (
    <>
      <section className="hero-home">
        <div className="hero-bg" />
        <div className="hero-shade" />
        <div className="hero-content container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>
              Jelajahi Kisah, Budaya,
              <br />
              dan Keajaiban Jawa Tengah.
            </h1>
            <p>
              Kenali lebih dekat kekayaan sejarah, budaya, kuliner, dan keindahan Jawa Tengah
              melalui berbagai cerita dan informasi menarik.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/jelajah">
                Jelajahi Cerita
              </Link>
              <Link className="btn btn-outline" to="/tentang">
                Tentang Kami
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section container nadine-yellow">
        <div className="section-head">
          <div>
            <span className="eyebrow">Pilihan Redaksi</span>
            <h2>Cerita Utama</h2>
          </div>
          <Link className="text-link" to="/jelajah">
            Lihat Semua <ArrowRight size={15} />
          </Link>
        </div>
        <motion.div className="featured-grid" {...reveal}>
          <Link className="featured-main" to={`/artikel/${featured[0].slug}`}>
            <img src={featured[0].featuredImage} alt={featured[0].title} />
            <div className="featured-overlay">
              <span className="category-badge">{featured[0].category}</span>
              <h3>{featured[0].title}</h3>
              <div className="metadata light">
                <span>28 Nov 2026</span>
                <span>{featured[0].readingTime} menit baca</span>
              </div>
            </div>
          </Link>
          <div className="featured-side">
            {featured.slice(1, 3).map((a) => (
              <Link className="featured-mini" key={a.id} to={`/artikel/${a.slug}`}>
                <img src={a.featuredImage} alt={a.title} />
                <div>
                  <span className="category-badge">{a.category}</span>
                  <h3>{a.title}</h3>
                  <div className="metadata">
                    <span>{a.readingTime} menit baca</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section category-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Temukan Dunia Jawa Tengah</span>
              <h2>Jelajahi Kategori</h2>
            </div>
          </div>
          <motion.div className="category-grid" {...reveal}>
            {categories.map((c) => (
              <Link
                className="category-card"
                key={c.id}
                to={c.slug === 'daerah' ? '/daerah' : `/kategori/${c.slug}`}
              >
                <img src={c.coverImage} alt={c.name} />
                <div className="category-overlay">
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Sorotan Terbaru</span>
            <h2>Artikel Terbaru</h2>
          </div>
          <Link className="text-link" to="/jelajah">
            Lihat Semua <ArrowRight size={15} />
          </Link>
        </div>
        <motion.div className="articles-grid" {...reveal}>
          {articles.slice(3, 9).map((a) => (
            <ArticleCard article={a} key={a.id} />
          ))}
        </motion.div>
      </section>

      <section className="section regions-section">
        <div className="container region-layout">
          <div className="region-copy">
            <span className="eyebrow">35 Kabupaten & Kota</span>
            <h2>Jelajahi Jawa Tengah</h2>
            <p>
              Dari pantai utara hingga perbukitan selatan, kenali karakter setiap wilayah dan kisah
              yang membentuknya.
            </p>
            <Link className="btn btn-primary" to="/daerah">
              Buka Peta Daerah
            </Link>
          </div>
          <div className="map-panel map-photo-panel">
            <img
              src="/images/peta-jateng.jpg"
              alt="Peta Provinsi Jawa Tengah beserta kabupaten dan kotanya"
            />
            <Link className="region-feature" to="/daerah">
              <MapPinned size={18} />
              <div>
                <small>Jelajahi</small>
                <strong>35 Kabupaten & Kota</strong>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section fact-section container">
        <div className="fact-card">
          <div>
            <span className="eyebrow">Fakta Menarik</span>
            <h2>{fact.title}</h2>
            <p>{fact.description}</p>
            <small>Sumber: {fact.source}</small>
          </div>
          <div className="fact-controls">
            <button
              aria-label="Fakta sebelumnya"
              onClick={() => setFactIndex((factIndex - 1 + funFacts.length) % funFacts.length)}
            >
              <ChevronLeft />
            </button>
            <span>
              {String(factIndex + 1).padStart(2, '0')} / {String(funFacts.length).padStart(2, '0')}
            </span>
            <button
              aria-label="Fakta berikutnya"
              onClick={() => setFactIndex((factIndex + 1) % funFacts.length)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="newsletter">
      <div className="container newsletter-inner">
        <div>
          <span className="eyebrow">Catatan Mingguan</span>
          <h2>Terus Jelajahi Keunikan Jawa Tengah</h2>
          <p>Dapatkan informasi dan cerita menarik mengenai Jawa Tengah.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSubmitted(true);
          }}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Alamat email
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Alamat email Anda"
            required
          />
          <button className="btn btn-primary" type="submit">
            Berlangganan
          </button>
        </form>
        {submitted && (
          <p className="newsletter-note" role="status">
            Terima kasih. Formulir demo telah diisi.
          </p>
        )}
      </div>
    </section>
  );
}
