import { Link } from 'react-router-dom';
import { categories } from '../data/categories';

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <span className="eyebrow">Tentang Kami</span>
          <h1>Menjaga Kisah Jawa Tengah Tetap Terbaca</h1>
          <p>
            JATENG INSIGHT adalah platform editorial digital yang mendekatkan pembaca pada sejarah,
            budaya, dan kehidupan masyarakat Jawa Tengah.
          </p>
        </div>
      </section>
      <section className="section container about-intro">
        <div>
          <span className="eyebrow">Latar Belakang</span>
          <h2>Keragaman yang layak dikenali.</h2>
        </div>
        <div>
          <p>
            Kekayaan Jawa Tengah tidak hanya hadir dalam candi dan tempat wisata, tetapi juga dalam
            bahasa, makanan, ritual, ukiran, dan cara masyarakat menyimpan ingatan bersama.
          </p>
          <p>
            JATENG INSIGHT menyusun cerita yang informatif dan mudah dinikmati agar warisan daerah
            dapat dipahami secara lebih dekat oleh pelajar, wisatawan, dan masyarakat umum.
          </p>
        </div>
      </section>
      <section className="about-image container">
        <img
          src="/images/peta-jateng.jpg"
          alt="Arsitektur dan budaya Jawa Tengah"
        />
      </section>
      <section className="section container mission-grid">
        <div>
          <span className="eyebrow">Visi</span>
          <h2>Menjadi ruang terpercaya untuk memahami Jawa Tengah.</h2>
        </div>
        <div>
          <span className="eyebrow">Misi</span>
          <ul>
            <li>Menyajikan informasi lokal yang relevan dan dapat ditelusuri.</li>
            <li>Mengangkat pengetahuan sejarah, budaya, dan daerah secara berimbang.</li>
            <li>Membuka jalur literasi yang indah dan mudah diakses.</li>
          </ul>
        </div>
      </section>
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Jelajahi Lebih Dalam</span>
            <h2>Kategori Informasi</h2>
          </div>
        </div>
        <div className="about-categories">
          {categories.map((c) => (
            <Link key={c.id} to={c.slug === 'daerah' ? '/daerah' : `/kategori/${c.slug}`}>
              <span>{c.name}</span>
              <b>{c.description}</b>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
