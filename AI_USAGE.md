# Penggunaan AI

Dokumen ini menjelaskan sejauh mana AI digunakan dalam pengerjaan technical test (client) ini.

## Tools

- **Claude Code** (Anthropic, model Claude Opus 5.5)

## Ringkasan

| Area | Menggunakan AI? |
| --- | --- |
| Setup project, router, layout, API layer (`api.ts`), query hooks (`query.tsx`), katalog produk, search, filter kategori | **Tidak** |
| Auth (store, interceptor, protected route), halaman admin Products & Orders, form produk, sheet & dialog reusable | **Ya** |
| UI halaman login | **Tidak** — block shadcn `login-01` (hasil CLI); AI hanya menyambungkan logika login |
| Logika cart & checkout | **Ya** — draf awal `add` ditulis manual lalu diperbaiki AI; sisanya ditulis AI |
| Badge kategori/stok di katalog, error state, filter tanggal order | **Ya** |
| Navbar responsive (dropdown menu di layar kecil) | **Ya** |
| Komponen `src/components/ui/*` | **Tidak** — hasil generate `shadcn` CLI |
| `README.md` dan `AI_USAGE.md` | **Ya** |

## Kontribusi Manual

### Fondasi aplikasi (ditulis tanpa AI)

- Setup project, router, layout, dan navbar awal
- API layer `src/lib/api.ts`: axios instance, seluruh tipe response/payload, dan fungsi untuk semua endpoint
- `src/lib/query.tsx`: TanStack Query hooks dan struktur query keys yang dipakai untuk caching dan invalidasi
- Pola zustand store (`useProductFilter`)
- Halaman katalog publik: list produk, search, filter kategori, loading skeleton, empty state

Kode yang ditulis AI mengikuti pola-pola di atas dan memakai API layer serta query hooks tersebut, bukan membuat arsitektur baru.

### Keputusan desain (oleh kandidat, diimplementasikan dengan bantuan AI)

- Cart disimpan dalam bentuk payload order (`{ product_id, quantity }[]`) agar checkout tidak perlu mapping
- Data produk di cart diambil per item lewat endpoint single product, bukan seluruh list produk
- Zustand `persist` untuk cart dan token (satu cara untuk semua state yang perlu bertahan setelah refresh)
- Detail produk, cart, form produk, dan detail order memakai sheet, bukan halaman terpisah
- Komponen sheet reusable dengan area aksi yang selalu berada di bawah agar seragam
- `/products` dan `/orders` khusus admin, redirect ke login jika belum login
- UI login memakai block shadcn `login-01`, bukan UI buatan AI
- Navbar di layar kecil memakai dropdown menu, sedangkan tombol cart tetap terlihat
- Perbaikan backend agar checkout tidak memerlukan login dan nama pemesan boleh mengandung spasi

## Estimasi Persentase

Dihitung dari jumlah baris yang ditambahkan per commit, tidak termasuk file hasil generate (template Vite/shadcn pada initial commit, `package-lock.json`, `src/components/ui/*`, bagian bawaan block `login-01`, dan aset gambar).

| Commit | Deskripsi | Baris | AI |
| --- | --- | --- | --- |
| `6947811` | Router, layout, API layer, query hooks, list produk, filter kategori | ±520 | Tidak |
| `d0b8cbf` | Search produk | ±125 | Tidak |
| `66a7706` | Ganti nama aplikasi | 2 | Tidak |
| `3aa44c2` | Auth, admin products & orders, cart sheet UI (tanpa ±70 baris bawaan block `login-01`) | ±1.280 | Ya |
| `8f99605` | Logika cart & checkout | ±90 | Ya |
| `bae45e8` | Badge kategori/stok, error state, filter tanggal order | ±50 | Ya |
| `980ebd3` | Navbar responsive dengan dropdown menu | ±40 | Ya |

- **Kode aplikasi frontend**: ±1.460 dari ±2.110 baris yang ditambahkan, sekitar **69% AI**. Dihitung dari baris yang masih ada di versi akhir (`git blame`), angkanya sekitar **73%**, karena sebagian kode manual awal (misalnya navbar dan card produk) kemudian diubah oleh commit AI.
- **Dokumentasi frontend** (`README.md`, `AI_USAGE.md`): **100% AI**, isi diperiksa ulang secara manual.
- **Gabungan kode frontend + backend**: backend (±1.000 baris) ditulis tanpa AI (lihat `AI_USAGE.md` di repository server), sehingga porsi AI pada seluruh kode aplikasi sekitar **47%**.

Seperti di repository server, kode dan dokumentasi sengaja tidak digabung menjadi satu angka karena bobotnya berbeda.

Jumlah baris adalah ukuran kasar: sebagian besar baris hasil AI berupa markup JSX (tabel, form, sheet), sedangkan bagian manual sebagian besar berupa API layer, tipe, dan hooks yang menjadi dasar seluruh halaman. Lihat bagian **Kontribusi Manual** di atas untuk konteksnya.

## Contoh Prompt

### 1. Bentuk data cart (desain kalkulasi cart & checkout)

> bentuk cart di storage saya inginnya langsung sesuai tipe payload dari order agar tidak perlu mapping kembali nantinya.

> untuk cart anggap tidak pakai usehook ts library tapi menggunakan zustand, dan zustandnya ini memanage localstorage

Hasilnya: cart disimpan sebagai `{ product_id, quantity }[]` (tipe `PostOrderPayload["items"]`) menggunakan `zustand/persist`, sehingga checkout mengirim `items` apa adanya. Harga dan stok tidak disimpan di localStorage, melainkan diambil dari `GET /products/{id}` per item (`useQueries`), sehingga kalkulasi total dan validasi stok selalu memakai data terbaru dari server. Query key yang sama dengan halaman detail dipakai agar cache dibagi, dan setelah checkout query produk di-invalidate agar stok yang sudah dikurangi server langsung tampil.

### 2. Perbaikan logika tambah ke cart (validasi stok)

> perbaiki
>
> ```ts
> add: (productId, stock, quantity) =>
>   set((state) => {
>     if (stock <= (quantity ?? 1)) {
>       return { ...state, items: state.items.push({ product_id: productId, quantity: quantity ?? 1 }) }
>     } else {
>       return state
>     }
>   }),
> ```

AI menemukan empat masalah pada draf manual tersebut: `push` mengembalikan panjang array (bukan array) dan memutasi state, kondisi stok terbalik, produk yang sudah ada di cart tidak dinaikkan quantity-nya (menjadi baris duplikat), dan `...state` tidak diperlukan karena `set` zustand sudah melakukan merge. Versi akhirnya membuat array baru dan membatasi quantity dengan `Math.min(..., stock)`.

## Catatan Lain

- Saat membaca kode backend untuk integrasi, AI menemukan dua hal yang kemudian diperbaiki **manual** di repository server: `POST /orders` sebelumnya membutuhkan login (pembeli tidak bisa checkout), dan rule `alpha:ascii` pada `customer_name` menolak nama yang mengandung spasi.
- Seluruh kode hasil AI telah dibaca, dijalankan, dan diuji secara manual sebelum di-commit. Commit yang berisi kode AI diberi penanda `(AI-assisted)`.
