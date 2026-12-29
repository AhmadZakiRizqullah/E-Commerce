'use client';

export default function ErrorPage() {
  return (
    <div className="container page">
      <title>Halaman gagal dimuat | E-Commerce</title>
      <h1>Halaman gagal dimuat</h1>
      <p>Server sedang bermasalah. Tunggu sebentar, lalu coba lagi.</p>
      <button type="button" className="btn btn-primary" onClick={() => location.reload()}>Coba lagi</button>
    </div>
  );
}
