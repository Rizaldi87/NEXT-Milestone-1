# Product Catalog — Cascading Filter (milestone-1)

Halaman katalog produk dinamis dengan cascading dropdown filter (Main Category → Sub-Category → Brand). Proyek ini merupakan implementasi challenge milestone: mengelola dependent states, sinkronisasi state dengan URL, dan manipulasi DOM sesuai spesifikasi ketat.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **React Router v7** — Data API (`createBrowserRouter` + `loader`)
- **Tailwind CSS 4**

## Fitur

- **Cascading filter 3 level**
  - `Main Category` → `Sub-Category` → `Brand`
  - Dropdown disabilitasi hingga level sebelumnya dipilih
  - Select strict dengan atribut `name`: `category`, `subcategory`, `brand`
- **State sinkron dengan URL** — menggunakan URL Search Params, sehingga filter tidak hilang saat halaman di-refresh
- **Simulasi fetch data** — data diambil via `loader` React Router dengan delay 1 detik
- **Breadcrumb dinamis** — menampilkan kombinasi filter terpilih (class `product-breadcrumb` + `aria-label="breadcrumb"`)
- **Reset Filter** — mengosongkan semua filter, mereset URL, dan menampilkan semua produk
- **Filter produk otomatis** — daftar produk menyesuaikan kombinasi filter terpilih

## Struktur Proyek

```
src/
├── api/
│   └── catalog-api.ts          # catalogLoader (simulasi fetch dengan delay)
├── components/
│   ├── BreadCrumb.tsx          # breadcrumb dinamis
│   ├── FilterPane.tsx          # 3 combobox cascading
│   └── ProductsTable.tsx       # tabel daftar produk
├── data/
│   └── dummy.ts                # JSON dummy (kategori, sub-kategori, brand, produk)
├── router/
│   └── app-router.tsx          # createBrowserRouter + loader
├── types/
│   ├── Brand.ts
│   ├── MainCategory.ts
│   ├── Product.ts
│   └── SubCategory.ts
├── App.tsx                     # halaman utama (URL state + filter + rendering)
├── main.tsx                    # entry point (RouterProvider)
└── index.css                   # Tailwind CSS
```

## Setup & Script

```bash
npm install        # install dependencies
npm run dev        # jalankan dev server
npm run build      # typecheck + build produksi (tsc -b && vite build)
npm run lint       # jalankan eslint
npm run preview    # preview hasil build
```

## Screenshots

### Filter Main Category

![main category filter](screenshots/main-category-filter.png)

### Filter Sub Category

![sub category filter](screenshots/sub-category-filter.png)

### Brand Category

![brand filter](screenshots/brand-filter.png)

### Loading

![loading](screenshots/loading.png)

### Reset Button Action

![reset button](screenshots/reset-button.png)
