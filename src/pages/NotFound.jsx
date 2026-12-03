import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-content">
        <span>404</span>
        <h1>Ups! Halaman Tidak Ditemukan.</h1>
        <p>Sepertinya cerita yang kamu cari tidak tersedia atau alamat halaman sudah berubah.</p>
        <Link className="btn btn-primary" to="/">
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
}
