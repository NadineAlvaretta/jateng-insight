import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submitSearch = (event) => {
    event.preventDefault();
    if (query.trim()) {
      setSearchOpen(false);
      navigate(`/pencarian?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const links = [
    ['Beranda', '/'],
    ['Jelajahi', '/jelajah'],
    ['Sejarah', '/kategori/sejarah'],
    ['Kuliner', '/kategori/kuliner'],
    ['Wisata', '/kategori/wisata'],
    ['Budaya', '/kategori/budaya'],
    ['Rumah Adat', '/kategori/arsitektur'],
    ['Seni & Kesenian', '/kategori/seni'],
    ['Fakta Menarik', '/kategori/fakta-menarik'],
    ['Daerah', '/daerah'],
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="nav-inner">
          <Link className="brand" to="/" aria-label="JATENG INSIGHT Beranda">
            <span>JATENG</span>
            <small>INSIGHT</small>
          </Link>
          <nav className="desktop-nav" aria-label="Navigasi utama">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            className="icon-button nav-search"
            onClick={() => setSearchOpen(true)}
            aria-label="Buka pencarian"
          >
            <Search size={18} />
          </button>
          <button
            className="icon-button menu-button"
            onClick={() => setOpen(true)}
            aria-label="Buka menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-menu-head">
              <span className="brand">
                <span>JATENG</span>
                <small>INSIGHT</small>
              </span>
              <button
                className="icon-button"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
              >
                <X />
              </button>
            </div>
            <nav>
              {links.map(([label, to]) => (
                <NavLink key={to} to={to} onClick={() => setOpen(false)}>
                  {label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
        {searchOpen && (
          <motion.div
            className="search-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="search-close"
              onClick={() => setSearchOpen(false)}
              aria-label="Tutup pencarian"
            >
              <X />
            </button>
            <form onSubmit={submitSearch}>
              <label htmlFor="global-search">Cari cerita Jawa Tengah</label>
              <div>
                <Search size={22} />
                <input
                  id="global-search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari artikel yang ingin kamu baca..."
                />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
