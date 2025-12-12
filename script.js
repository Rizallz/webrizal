// =======================================================
// TOMBOL KE ATAS
// =======================================================

const toTop = document.getElementById("toTop");
window.onscroll = () => {
  toTop.style.display = window.scrollY > 300 ? "block" : "none";
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =======================================================
// POPUP BERITA (AUTO LOAD KONTEN)
// =======================================================

function showPopup(type) {
  const popup = document.getElementById("popup");
  const content = document.getElementById("popup-content");

  const isi = {
    teknologi: {
      judul: "Teknologi Tangerang Menuju Smart City",
      isi: "Pemerintah Kota Tangerang terus mengembangkan sistem smart city...",
      img: "images/tech.jpg"
    },
    gayahidup: {
      judul: "Tren Ngopi di Tangerang yang Semakin Kreatif",
      isi: "Kedai kopi di Tangerang kini tak sekadar tempat nongkrong...",
      img: "images/cafe.jpg"
    },
    opini: {
      judul: "Melestarikan Budaya di Tengah Modernisasi",
      isi: "Masyarakat Tangerang menghadapi tantangan menjaga budaya...",
      img: "images/opinix.jpg"
    },
    budaya: {
      judul: "Festival Cisadane, Perpaduan Budaya yang Meriah",
      isi: "Festival Cisadane menjadi ikon budaya tahunan Tangerang...",
      img: "images/cisadane.jpg"
    },

    politik: {
      judul: "Dinamika Politik Tangerang Memanas Menjelang Pemilu",
      isi: "Berbagai pergerakan politik lokal mulai terlihat...",
      img: "images/politikx.jpg"
    },
    kriminal: {
      judul: "Kasus Kriminal di Tangerang Meningkat",
      isi: "Pihak kepolisian memperketat pengamanan...",
      img: "images/polisi.jpg"
    },
    ekonomi: {
      judul: "UMKM Tangerang Tumbuh Pesat",
      isi: "Program digitalisasi UMKM berhasil membantu...",
      img: "images/economics aesthetic wallpaper.jpg"
    },
    olahraga: {
      judul: "Komunitas Lari Tangerang Adakan Marathon",
      isi: "Ratusan peserta ikut serta dalam event lari...",
      img: "images/lari.jpg"
    },
    pendidikan: {
      judul: "Sekolah di Tangerang Terapkan Kurikulum Baru",
      isi: "Kurikulum berbasis projek mulai diimplementasikan...",
      img: "images/pendidikann.jpg"
    },
    kesehatan: {
      judul: "Rumah Sakit Tangerang Tambah Fasilitas Baru",
      isi: "Fasilitas kesehatan baru diaktifkan...",
      img: "images/fasilitas.jpg"
    },
    travel: {
      judul: "Tempat Wisata Baru Jadi Favorit",
      isi: "Destinasi wisata modern kini semakin ramai...",
      img: "images/destinasi.jpg"
    },
    kuliner: {
      judul: "Kuliner Legendaris Tangerang Viral Lagi",
      isi: "Laksa Tangerang dan kuliner klasik kembali naik daun.",
      img: "images/Laksa Betawi.jpg"
    },
    komunitas: {
      judul: "Komunitas Motor Gelar Aksi Sosial",
      isi: "Ratusan anggota komunitas berbagi kepada masyarakat.",
      img: "images/berbagi.jpg"
    },
    event: {
      judul: "Festival Kota Tangerang Meriah",
      isi: "Festival menampilkan seni budaya, bazar, dan musik.",
      img: "images/festival.jpg"
    },
    cuaca: {
      judul: "BMKG Keluarkan Peringatan Cuaca Ekstrem",
      isi: "Warga diminta waspada hujan deras dan angin kencang.",
      img: "images/hujan.jpg"
    },
    transportasi: {
      judul: "Lalu Lintas Tangerang Padat",
      isi: "Kemacetan terjadi di beberapa titik padat penduduk.",
      img: "images/macet.jpg"
    },
    properti: {
      judul: "Harga Properti Tangerang Naik",
      isi: "Kawasan barat jadi favorit investasi.",
      img: "images/propertix.jpg"
    },
    lingkungan: {
      judul: "Penghijauan Kota Diperluas",
      isi: "Ribuan pohon baru ditanam demi udara lebih baik.",
      img: "images/pohon.jpg"
    },
    sejarah: {
      judul: "Sejarah Kota Tangerang yang Jarang Diketahui",
      isi: "Peninggalan sejarah penting mulai diangkat kembali.",
      img: "images/masjid.jpg"
    },
    musik: {
      judul: "Musisi Tangerang Tembus Nasional",
      isi: "Talenta lokal berkembang melalui platform digital.",
      img: "images/musisi.jpg"
    },
    film: {
      judul: "Komunitas Film Rilis Film Pendek",
      isi: "Karya bertema budaya lokal semakin populer.",
      img: "images/komunitasx.jpg"
    },
  
    otomotif: {
      judul: "Komunitas Otomotif Tangerang Semakin Aktif",
      isi: "Berbagai event otomotif dan touring rutin digelar komunitas motor dan mobil di Tangerang.",
      img: "images/touring.jpg"
    },
    
    startup: {
      judul: "Startup Teknologi Tangerang Mulai Berkembang",
      isi: "Perkembangan startup lokal di bidang aplikasi, AI, dan digital marketing semakin meningkat.",
      img: "images/ai.jpg"
    },
    
    fashion: {
      judul: "Tren Fashion Anak Muda Tangerang",
      isi: "Brand lokal mulai naik daun dan banyak digemari kaum muda.",
      img: "images/lokal.jpg"
    },
    
    
  };

  const data = isi[type];

  // Efek fade-in popup
  content.style.opacity = "0";
  setTimeout(() => {
    content.innerHTML = `
      <button class="close" onclick="closePopup()">Tutup</button>
      <img src="${data.img}" alt="${data.judul}">
      <h3>${data.judul}</h3>
      <p>${data.isi}</p>
    `;
    content.style.opacity = "1";
  }, 150);

  popup.style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

const toggleBtn = document.getElementById("modeToggle");

// Klik tombol
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("night");

  // Simpan ke localStorage
  localStorage.setItem("theme", document.body.classList.contains("night") ? "night" : "day");
});

// Saat halaman dibuka, load tema terakhir
const saved = localStorage.getItem("theme");

if (saved === "night") {
  document.body.classList.add("night");
}




