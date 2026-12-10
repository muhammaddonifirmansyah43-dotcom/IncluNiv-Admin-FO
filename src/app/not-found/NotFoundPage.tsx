
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="notfound-page">
      <div className="notfound-decoration decoration-one" />
      <div className="notfound-decoration decoration-two" />

      <div className="notfound-wrapper">

        <section className="notfound-card">

          <div className="notfound-visual">
            <div className="notfound-visual-glow" />

            <span className="notfound-floating floating-top">
              Oops!
            </span>

            <div className="notfound-number">
              4<span>🥺</span>4
            </div>

            <div className="notfound-visual-caption">
              <span className="caption-dot" />
              Lost in the digital space?
            </div>

            <div className="notfound-circle circle-one" />
            <div className="notfound-circle circle-two" />
          </div>

          <div className="notfound-information">

            <span className="notfound-status">
              <span className="status-dot" />
              ERROR 404
            </span>

            <h1>
              Oops! Sepertinya Kamu
              <span> Tersesat.</span>
            </h1>

            <p className="notfound-message">
              Halaman yang kamu cari tidak dapat ditemukan
              atau mungkin sudah dipindahkan.
              Jangan khawatir, perjalanan belajarmu
              tetap bisa dilanjutkan!
            </p>

            <div className="notfound-divider" />

            <p className="notfound-hint">
              <span>💡</span>
              Periksa kembali alamat URL atau kembali
              ke halaman utama IncluNiv.
            </p>

            <Link href="/" className="notfound-button">
              <span>Kembali ke Beranda</span>
            </Link>

          </div>
        </section>

        <footer className="notfound-footer">
          <span>© IncluNiv</span>
          <span>Inclusive Learning for Everyone</span>
        </footer>

      </div>
    </main>
  );
}
