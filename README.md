# Adventure Travel Group — Technical Test (Client)

Frontend **MiniShop** untuk studi kasus technical test Adventure Travel Group: katalog produk, cart, checkout, serta halaman admin untuk mengelola produk dan melihat order. Terhubung ke REST API Laravel di repository [tech-test-adventure-travel-group-server](https://github.com/ansthsys/tech-test-adventure-travel-group-server).

## Fitur

**Pembeli (tanpa login)**

- Katalog produk: nama, harga, deskripsi, gambar, kategori, stok
- Search berdasarkan nama dan filter berdasarkan kategori
- Detail produk dalam sheet
- Cart: tambah, ubah jumlah, hapus, total otomatis, quantity dibatasi stok
- Cart tersimpan di localStorage (tidak hilang saat refresh)
- Checkout dengan nama pemesan, lalu dialog "Order berhasil" berisi ringkasan order

**Admin (login)**

- Products: tabel produk, detail, tambah, edit, dan hapus dengan konfirmasi
- Orders: tabel order dengan pencarian nama dan filter tanggal, serta detail order
- Route `/products` dan `/orders` diproteksi; tanpa login diarahkan ke `/login`
- Error validasi dari API (422) ditampilkan per field pada form

## Tech Stack

| Library | Alasan |
| --- | --- |
| React 19 + Vite + TypeScript | Setup cepat, build ringan, type-safe terhadap bentuk response API |
| React Router | Routing sederhana dengan layout route untuk proteksi halaman admin |
| TanStack Query | Caching, loading/error state, dan invalidasi data (stok ter-update setelah checkout) tanpa state manual |
| Zustand (+ `persist`) | State global yang ringkas; `persist` dipakai untuk cart dan token login di localStorage |
| Axios | Interceptor untuk menyisipkan token dan menangani 401 secara terpusat |
| shadcn/ui (Base UI) + Tailwind CSS | Komponen siap pakai yang aksesibel dan mudah disesuaikan, responsive |

## Menjalankan Secara Lokal

Kebutuhan: Node.js 20+.

```bash
npm install
npm run dev
```

Aplikasi berjalan di `http://localhost:5173`.

Secara default client memakai API yang sudah di-deploy. Untuk memakai server lokal, ubah `BASE_URL` di `src/lib/api.ts` menjadi `http://localhost:8000/api`, lalu jalankan server sesuai README repository server (`php artisan migrate --seed` sudah mengisi data produk, kategori, dan akun admin).

Akun admin untuk login ada di README repository server (bagian **Akun Admin**) dan juga ditampilkan pada tooltip di halaman login.

Script lain:

```bash
npm run build      # type-check + build production
npm run lint
npm run typecheck
```

## Deployment

| Bagian | URL |
| --- | --- |
| Frontend | https://tech-test-adventure-travel-group-cl-woad.vercel.app |
| API | `https://tech-test-adventure-travel-group-server.ansthsys.my.id/api` |

`vercel.json` berisi rewrite ke `/` agar refresh pada route seperti `/products` tidak 404.

## Endpoint API yang Dipakai

Detail request/response lengkap ada di README repository server.

| Method | Endpoint | Auth | Dipakai di |
| --- | --- | --- | --- |
| `POST` | `/api/login` | - | Halaman login → `{ "token": "..." }` |
| `GET` | `/api/categories` | - | Filter kategori, badge kategori, form produk |
| `GET` | `/api/products?search=&filter=` | - | Katalog dan tabel admin |
| `GET` | `/api/products/{id}` | - | Detail produk, data item di cart |
| `POST` | `/api/products` | Ya | Tambah produk |
| `PATCH` | `/api/products/{id}` | Ya | Edit produk |
| `DELETE` | `/api/products/{id}` | Ya | Hapus produk |
| `POST` | `/api/orders` | - | Checkout |
| `GET` | `/api/orders?search=&startDate=&endDate=` | Ya | Tabel order admin |
| `GET` | `/api/orders/{id}` | Ya | Detail order |

Contoh body checkout (`POST /api/orders`), dikirim langsung dari isi cart tanpa mapping:

```json
{
  "customer_name": "Budi Santoso",
  "items": [
    { "product_id": 1, "quantity": 2 },
    { "product_id": 5, "quantity": 1 }
  ]
}
```

Response `201` berisi order beserta `items`, dipakai untuk dialog "Order berhasil". Jika stok tidak cukup, API membalas `400` dengan `message` yang ditampilkan di cart.

## Struktur Singkat

```
src/
  lib/api.ts          # axios instance, interceptor, tipe, fungsi API, helper error
  lib/query.tsx       # TanStack Query hooks + query keys
  hooks/              # zustand store: filter produk, auth, cart
  components/         # komponen aplikasi (AppSheet, CartSheet, ProductFormSheet, ...)
  components/ui/      # komponen shadcn/ui (hasil CLI)
  pages/              # Home, Login, Products, Orders
```

## Known Limitations

### Dari saya

- Karena keterbatasan waktu, fitur setelah katalog (auth, admin, cart, checkout) dikerjakan dengan bantuan AI agar semua requirement terpenuhi. Arsitektur, API layer, dan keputusan desain tetap dari saya. Rincian ada di [AI_USAGE.md](AI_USAGE.md).

### Ditemukan AI saat review kode

- Kredensial akun demo ditampilkan di tooltip halaman login untuk memudahkan reviewer; akun yang sama berlaku di server deployment.
- Token disimpan di localStorage (rentan XSS dibanding cookie httpOnly); dipilih karena API memakai Bearer token Sanctum.
- Cart hanya tersimpan di browser; validasi stok final tetap dilakukan server saat checkout.
- Belum ada pagination untuk produk maupun order.
- Tidak ada CRUD kategori di frontend (endpoint tersedia di API).
- Validasi server mewajibkan stok minimal 1 saat membuat/mengubah produk, sehingga stok tidak bisa diset 0 dari form.
- Belum ada automated test di frontend.
- Bundle belum di-code-split (sekitar 570 kB sebelum gzip).

## Penggunaan AI

Lihat [AI_USAGE.md](AI_USAGE.md).
