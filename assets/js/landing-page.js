/**
 * KONFIGURASI UTAMA:
 * Ubah nomor berikut menjadi nomor WhatsApp Anda (awali dengan 62).
 */
const DEFAULT_ADMIN_WA = "6285795790749"; // Ganti dengan nomor WhatsApp admin Anda

const activeAdminWa = DEFAULT_ADMIN_WA;

document.addEventListener("DOMContentLoaded", () => {
  renderAksesMudah();
});

const aksesMudahSekitar = [
  {
    id: "pendidikan",
    kategori: "Pendidikan",
    subjudul: "Sekolah & Kampus",
    icon: "fa-solid fa-graduation-cap",
    lokasi: [
      {
        nama: "SD Negeri 1 Sampora",
        alamat: "Jl. Raya Cilimus No. 78, Caracas, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=SD+Negeri+1+Sampora&query_place_id=ChIJnQezv78Zby4RcbQzeR-G7AU",
      },
      {
        nama: "SMP Negeri 3 Cilimus",
        alamat: "Jl. Olahraga No. 164, Sampora, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=SMP+Negeri+3+Cilimus&query_place_id=ChIJc5xII6AZby4RyFmm9eL1lq4",
      },
      {
        nama: "SMK Negeri 1 Cilimus",
        alamat: "Jl. Baru Lingkar, Caracas, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=SMK+Negeri+1+Cilimus&query_place_id=ChIJA4P9BJoZby4RHNqHm98QyRA",
      },
      {
        nama: "SMK Budi Bhakti Mandirancan",
        alamat: "Jl. Raya Cimalati Sukasari, Kec. Mandirancan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=SMK+Budi+Bhakti+Mandirancan&query_place_id=ChIJPaL1Ai4fby4RBf61qY51gs8",
      },
      {
        nama: "SMA Negeri 1 Mandirancan",
        alamat: "Jl. Siliwangi No. IA, Kec. Mandirancan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=SMA+Negeri+1+Mandirancan&query_place_id=ChIJ_R7q_NUYby4R8Dwi0g7wF_8",
      },
      {
        nama: "Pondok Pesantren As Shidqu",
        alamat: "Jl. Raya Cirebon-Kuningan KM 10, Sampora",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Pondok+Pesantren+As+Shidqu&query_place_id=ChIJB2vYPnYZby4RyC6-J1sM46E",
      },
      {
        nama: "PKBM Succes Jaya",
        alamat: "Caracas, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=PKBM+SUCCES+JAYA&query_place_id=ChIJDWImt5cZby4RinoS9i9DtVo",
      },
      {
        nama: "POLTEK SCI",
        alamat: "Penambangan, Kec. Sedong, Kab. Cirebon",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=POLTEK+SCI&query_place_id=ChIJKY34wo0bby4RR2LLqM73g9U",
      },
      {
        nama: "Universitas Kuningan (UNIKU)",
        alamat: "Jl. Cut Nyak Dhien No. 36A, Cijoho, Kuningan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Universitas+Kuningan&query_place_id=ChIJL4qrdKAWby4RzCnKG3QQOGY",
      },
      {
        nama: "Kampus 1 Universitas Muhammadiyah Kuningan",
        alamat: "Jl. Raya Cigugur No. 28, Kuningan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Kampus+1+Universitas+Muhammadiyah+Kuningan&query_place_id=ChIJsW7aztQVby4RstdSJ7yUNeM",
      },
      {
        nama: "Universitas Islam Al-Ihya Kuningan (UNISA)",
        alamat: "Jl. Mayasih No. 11, Cigugur, Kuningan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Universitas+Islam+Al+Ihya+Kuningan&query_place_id=ChIJIwV0nxwWby4R-EP7P4D4Y4k",
      },
      {
        nama: "Universitas Bhakti Husada Indonesia",
        alamat: "Jl. Lkr. Bayuning No. 2, Kadugede, Kuningan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Universitas+Bhakti+Husada+Indonesia&query_place_id=ChIJeUdEpNMVby4RSrqJQrp-ynU",
      },
    ],
  },
  {
    id: "kesehatan",
    kategori: "Kesehatan",
    subjudul: "RS & Klinik",
    icon: "fa-solid fa-heart-pulse",
    lokasi: [
      {
        nama: "RS Pradipa Medika (Avisena Kuningan)",
        alamat: "Jl. Caracas-Mandirancan No. 144, Caracas",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=RS+Pradipa+Medika+Avisena+Kuningan&query_place_id=ChIJ6ew15AoZby4RZz-BfW6MHGk",
      },
      {
        nama: "UPTD Puskesmas Cilimus",
        alamat: "Jl. Raya Cilimus No. 172, Bojong, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=UPTD+Puskesmas+Cilimus&query_place_id=ChIJ4UvFXMAZby4RP45pWukrcF8",
      },
      {
        nama: "Klinik Pratama Selma Medika",
        alamat: "Dusun Manis, Bojong, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Klinik+Pratama+Selma+Medika&query_place_id=ChIJa618DQAZby4RmO5Cn3jUQtU",
      },
      {
        nama: "Puskesmas Linggarjati",
        alamat: "Linggarjati, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Puskesmas+Linggarjati&query_place_id=ChIJA_TsUIAZby4Rgi7BaKwA47M",
      },
      {
        nama: "Puskesmas Kuningan",
        alamat: "Jl. RE. Martadinata, Cijoho, Kec. Kuningan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Puskesmas+Kuningan&query_place_id=ChIJP9vVOZkWby4RkEuHzCMHl14",
      },
    ],
  },
  {
    id: "keuangan",
    kategori: "Keuangan",
    subjudul: "Bank & ATM",
    icon: "fa-solid fa-building-columns",
    lokasi: [
      {
        nama: "Bank BRI Caracas",
        alamat: "Jl. Caracas-Cibuntu, Caracas, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Bank+BRI+Caracas+Cilimus&query_place_id=ChIJjQzFFZkZby4RjF0_VpXvWDk",
      },
      {
        nama: "Bank BRI Unit Cilimus II",
        alamat: "Jl. Raya Bojong, Bojong, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Bank+BRI+Unit+Cilimus+II&query_place_id=ChIJeQrGf8EZby4Rxksx1KnRDOo",
      },
      {
        nama: "Bank BTN - Kantor Kas Cilimus",
        alamat: "Jl. Raya Cilimus No. 98, Bojong, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Bank+BTN+Cilimus&query_place_id=ChIJLzUwcMEZby4Rt1DoNfLuftA",
      },
      {
        nama: "BNI KK Cilimus",
        alamat: "Jl. Abdullah, Cilimus, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=BNI+KK+Cilimus&query_place_id=ChIJGUz1N74Zby4R-tWF2keD0ls",
      },
    ],
  },
  {
    id: "belanja",
    kategori: "Minimarket & Pasar",
    subjudul: "Belanja Harian",
    icon: "fa-solid fa-basket-shopping",
    lokasi: [
      {
        nama: "Pasar Cilimus",
        alamat: "Cilimus, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Pasar+Cilimus&query_place_id=ChIJg0jp870Zby4RzkMTmeh8Nnc",
      },
      {
        nama: "Toko 31 Cilimus (Grosir Sembako)",
        alamat: "Cilimus, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Toko+31+Cilimus&query_place_id=ChIJgWdiMsAZby4RRhWMN7Xyg54",
      },
      {
        nama: "Indomaret Bojong Cilimus",
        alamat: "Jl. Raya Jalaksana No. 11, Bandorasa Wetan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Indomaret+Bojong+Cilimus&query_place_id=ChIJoenDB10Zby4R4bFNdYracPM",
      },
    ],
  },
  {
    id: "kuliner",
    kategori: "Coffee Shop & Kuliner",
    subjudul: "Area Hangout",
    icon: "fa-solid fa-mug-hot",
    lokasi: [
      {
        nama: "Xalilana Resto & Coffee",
        alamat: "Jl. Cilimus-Cibuntu, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=XALILANA+RESTO+%26+COFFEE&query_place_id=ChIJ4dycUQAZby4RDVVhlD6aS_o",
      },
      {
        nama: "Warung Sunda Alam Rainbow",
        alamat: "Jl. Cilimus-Cibuntu, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Warung+Sunda+Alam+Rainbow&query_place_id=ChIJk0eidgAZby4RqRghVDgch8E",
      },
      {
        nama: "Pawon Rainbow",
        alamat: "Jl. SMP, Bojong, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Pawon+rainbow&query_place_id=ChIJ4XwUDwAZby4R1MMTqW49CoI",
      },
      {
        nama: "Saung Kopi Hawwu",
        alamat: "Jl. Adipati, Cirendang, Kec. Kuningan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Saung+Kopi+Hawwu&query_place_id=ChIJbe4i_eAXby4RTBIzaGCTtRY",
      },
      {
        nama: "Sagof Coffee Eatery",
        alamat: "Talaga Surian, Puncak, Kec. Cigugur",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Sagof+Coffee+Eatery&query_place_id=ChIJ3zdm1HEXby4RwJsGA9nBG50",
      },
    ],
  },
  {
    id: "olahraga",
    kategori: "Olahraga & Gym",
    subjudul: "Fasilitas Kebugaran",
    icon: "fa-solid fa-dumbbell",
    lokasi: [
      {
        nama: "Lapangan Bulu Tangkis Caracas",
        alamat: "Caracas, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=LAPANGAN+BULU+TANGKIS+Caracas&query_place_id=ChIJTXIk7lAZby4RwPUCbfO-dBg",
      },
      {
        nama: "Lapangan Olahraga Cilimus (Ciloklok)",
        alamat: "Cilimus, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Lapangan+Olahraga+Cilimus+Ciloklok&query_place_id=ChIJkx6N5r8Zby4RmQnf3kiCCp4",
      },
      {
        nama: "Boyo Muscle Gym",
        alamat: "Jl. Bandorasa-Linggarjati, Bandorasa Kulon",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Boyo+Muscle+Gym&query_place_id=ChIJW1LJtB4Zby4RodkirOL4yNM",
      },
      {
        nama: "Anrimusthi Badminton Center",
        alamat: "Purwawinangun, Kec. Kuningan",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Anrimusthi+Badminton+Center&query_place_id=ChIJjV0MxkUVby4RWJFYHA1p6eM",
      },
    ],
  },
  {
    id: "ibadah",
    kategori: "Tempat Ibadah",
    subjudul: "Masjid Terdekat",
    icon: "fa-solid fa-mosque",
    lokasi: [
      {
        nama: "Masjid Baitul Ma'mur",
        alamat: "Sampora, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Masjid+Baitul+Ma'mur+Sampora&query_place_id=ChIJo8zmBHYZby4RqNhN3HUvH7k",
      },
      {
        nama: "Masjid Al-Mukralim",
        alamat: "Sampora, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=MASJID+AL-MUKRALIM+Sampora&query_place_id=ChIJLQMHtQsZby4Rdo0c6EMuzC8",
      },
      {
        nama: "Masjid Sanjan Sakinah",
        alamat: "Sampora, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=MASJID+SANJAN+SAKINAH+Sampora&query_place_id=ChIJCfhUR3cZby4R2592QkAs7w8",
      },
      {
        nama: "Masjid Al Falah",
        alamat: "Desa Sampora RT 19 RW 07, Kec. Cilimus",
        gmapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Masjid+Al+Falah+Sampora&query_place_id=ChIJjU6-4J8Zby4RsJnWUokCAbs",
      },
    ],
  },
];

function renderAksesMudah() {
  const grid = document.getElementById("akses-mudah-grid");
  if (!grid) return;

  grid.innerHTML = aksesMudahSekitar
    .map(
      (kategori) => `
        <button
          type="button"
          onclick="openAksesMudahModal('${kategori.id}')"
          class="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-3.5 text-left flex items-center gap-3 hover:bg-white/15 hover:border-amber-400/40 transition"
        >
          <span class="w-11 shrink-0 text-center text-2xl font-display font-extrabold text-amber-400">${kategori.lokasi.length}</span>
          <span class="min-w-0 text-xs leading-tight flex-1">
            <span class="font-semibold block text-white">${kategori.kategori}</span>
            <span class="text-slate-300 text-[11px]">${kategori.subjudul}</span>
          </span>
          <i class="${kategori.icon} text-amber-400/70 text-sm"></i>
        </button>
      `,
    )
    .join("");
}

function openAksesMudahModal(id) {
  const kategori = aksesMudahSekitar.find((item) => item.id === id);
  if (!kategori) return;

  document.getElementById("akses-mudah-modal-title").textContent =
    kategori.kategori;
  document.getElementById("akses-mudah-modal-subtitle").textContent =
    `${kategori.subjudul} · ${kategori.lokasi.length} lokasi`;
  document.getElementById("akses-mudah-modal-list").innerHTML = kategori.lokasi
    .map(
      (lokasi) => `
        <a
          href="${lokasi.gmapsUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="block p-4 rounded-2xl border border-slate-200 hover:border-brand-300 hover:bg-brand-50/40 transition group"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="font-bold text-sm text-slate-900 group-hover:text-brand-800">${lokasi.nama}</div>
              <div class="text-xs text-slate-500 mt-1 leading-relaxed">${lokasi.alamat}</div>
            </div>
            <i class="fa-solid fa-location-arrow text-brand-700 mt-1"></i>
          </div>
        </a>
      `,
    )
    .join("");

  const modal = document.getElementById("akses-mudah-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
}

function closeAksesMudahModal() {
  const modal = document.getElementById("akses-mudah-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

function showToast(msg) {
  const toast = document.getElementById("toast-box");
  const toastMsg = document.getElementById("toast-message");
  toastMsg.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3200);
}

function switchPaymentTab(tabName) {
  const tabs = ["subsidi", "komersil", "cash"];
  tabs.forEach((tab) => {
    const button = document.getElementById(`tab-btn-${tab}`);
    const panel = document.getElementById(`tab-panel-${tab}`);
    if (tab === tabName) {
      button.classList.add("bg-brand-800", "text-white", "shadow-sm");
      button.classList.remove("text-slate-600", "hover:text-slate-900");
      panel.classList.remove("hidden");
    } else {
      button.classList.remove("bg-brand-800", "text-white", "shadow-sm");
      button.classList.add("text-slate-600", "hover:text-slate-900");
      panel.classList.add("hidden");
    }
  });
}

function selectSchemeFromCard(schemeValue) {
  const selectSkema = document.getElementById("select-skema");
  selectSkema.value = schemeValue;
  showToast(`Paket "${schemeValue}" dipilih!`);
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const nama = document.getElementById("input-nama").value.trim();
  const skema = document.getElementById("select-skema").value;
  const catatan = document.getElementById("input-catatan").value.trim();

  if (!nama) {
    showToast("Mohon isi nama lengkap Anda terlebih dahulu.");
    return;
  }

  let message = `Halo Admin *Rumah Ningrat Sampora Series 2025*,\n\n`;
  message += `Saya tertarik untuk konsultasi / booking unit dengan detail berikut:\n`;
  message += `• *Nama:* ${nama}\n`;
  message += `• *Skema Pembayaran:* ${skema}\n`;
  if (catatan) {
    message += `• *Domisili / Catatan:* ${catatan}\n`;
  }
  message += `\nMohon info langkah selanjutnya dan klaim *Gratis DP, Pagar & Garansi 1 Tahun*. Terima kasih!`;

  const waUrl = `https://wa.me/${activeAdminWa}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

function toggleWaWidget() {
  const popup = document.getElementById("wa-widget-popup");
  popup.classList.toggle("hidden");
}

function openQuickWa(textMessage) {
  const waUrl = `https://wa.me/${activeAdminWa}?text=${encodeURIComponent(textMessage)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}
