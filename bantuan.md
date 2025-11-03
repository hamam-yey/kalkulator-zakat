/* ------------------- */
/* RESET & GLOBAL STYLES */
/* ------------------- */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "Poppins", sans-serif;
  background-color: #121212; /* Latar belakang gelap untuk galeri */
  color: #ffffff;
}

/* ------------------- */
/* HEADER              */
/* ------------------- */
.gallery-header {
  text-align: center;
  padding: 60px 20px;
  background-color: #1f1f1f;
}

.gallery-header h1 {
  font-size: 48px;
  font-weight: 600;
  margin-bottom: 10px;
}

.gallery-header p {
  font-size: 18px;
  font-weight: 300;
  color: #a0a0a0;
  max-width: 600px;
  margin: 0 auto;
}

/* ------------------- */
/* GALLERY CONTAINER (GRID) */
/* ------------------- */
.gallery-container {
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;

  /* INTI DARI CSS GRID */
  display: grid;
  /* Membuat 3 kolom dengan lebar yang sama secara otomatis */
  grid-template-columns: 1fr 2fr 1fr;
  gap: 20px;
}

/* ------------------- */
/* GALLERY ITEM (KARTU FOTO) */
/* ------------------- */
.gallery-item {
  position: relative; /* Diperlukan untuk positioning overlay */
  overflow: hidden; /* Memastikan gambar tidak keluar dari sudut melengkung */
}

.gallery-item:hover {
  transform: scale(1.05); /* Efek zoom saat di-hover */
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Memastikan gambar memenuhi kotak tanpa gepeng */
  display: block; /* Menghilangkan spasi aneh di bawah gambar */
  transition: opacity 0.3s ease;
}
.gallery-container2 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin: auto;
  padding: 40px;
  gap: 10px;
}

.galeri1 {
  display: grid;
  grid-template-columns: 2fr 1fr 2fr;
  grid-template-rows: 1fr 1fr; 
  
  margin: auto;
  padding: 40px;
  gap: 10px;
}

.img1 { grid-area: img1; }
.img2 { grid-area: img2; }
.img3 { grid-area: img3; }
.img4 { grid-area: img4; }
.img5 { grid-area: img5; }
.img6 { grid-area: img6; }
