# El-Heba — Agricultural Products & Food Export

A bilingual (Arabic/English, RTL/LTR) B2B export catalog and e-commerce site for
**El-Heba for Agricultural Products & Food Export**, built with React (Vite),
Tailwind CSS, Framer Motion, Firebase (Realtime Database, Auth) and
Cloudinary (image hosting/compression for product photos).

## Features

- Homepage layout: a "فئاتنا" heading, then a small quick-access grid
  showing **every** category (always visible, regardless of the toggle
  below), then a detailed showcase section per category — name, a big
  banner image, and a horizontal product carousel — for categories with
  `showOnHome` enabled. The grid card's thumbnail (`image`) and the
  showcase's big banner (`bannerImage`) are two independent fields, each
  uploaded separately from the category editor.
- Category listing page with search, and a product details page with a
  photo gallery and full specs table.
- Language switcher (AR/EN) that flips the whole layout between `dir="rtl"`
  and `dir="ltr"`.
- WhatsApp floating button + header quick-action with a pre-filled export
  inquiry message.
- "Download PDF Catalog" header button (place your PDF at
  `public/catalog/el-heba-catalog.pdf`).
- "Request a Quote" modal (B2B inquiry form) available globally and
  pre-filled with a product name from the product page. Submissions are
  written to `inquiries` in Realtime Database.
- Admin dashboard at `/admin` (protected by Firebase Auth email/password):
  - Sidebar lists every category; click one to manage only that category's
    products (add/edit/delete) — no category dropdown, the category is
    already fixed by which sidebar item you're on.
  - Add/edit/delete categories directly from the sidebar (pencil/trash
    icons, "+" to add). Each category has two independent images — a
    small thumbnail for the homepage quick-access grid, and a big banner
    for that category's homepage product showcase — both uploaded via
    Cloudinary. The "show products on homepage" checkbox controls the
    whole showcase section; a separate "show banner" checkbox (once a
    banner is uploaded) hides just the big image without deleting it —
    the products still show on their own, with no placeholder in its
    place. Product, category-thumbnail and banner images are all served
    through a Cloudinary transformation (`f_auto,q_auto`, sized and
    sharpened per use) to reduce pixelation — see `src/lib/cloudinary.js`.
    For genuinely sharp banners, upload source photos at least as large as
    they'll be displayed (Cloudinary can optimize encoding, not invent
    missing detail).
  - "طلبات عروض الأسعار" (Quote requests) view lists every B2B inquiry
    submitted through the Quote modal anywhere on the site, with a live
    unread-style count badge.
- All public data (categories, products) is synced in real time from
  Firebase Realtime Database — no server needed.

## 1. Install

```bash
npm install
```

## 2. Configure Firebase

1. Create a Firebase project at https://console.firebase.google.com.
2. Enable **Realtime Database** and **Authentication** (Email/Password
   provider). Storage is not used — product images are hosted on
   Cloudinary instead (see step 3).
3. Create an admin user under Authentication → Users (this is who can log
   in at `/admin`).
4. Copy `.env.example` to `.env` and fill in your project's web app config
   (Project settings → General → Your apps → SDK setup and configuration):

```bash
cp .env.example .env
```

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

The app seeds the 5 default categories (Fresh Vegetables, Fresh Fruits,
Frozen IQF, Legumes & Grains, Processed & Dried Goods) into
`categories` automatically the first time it runs against an empty
database — see `src/data/seedCategories.js`.

### Suggested Realtime Database rules

Public read for the catalog, public create for inquiries, admin-only write
for catalog data:

```json
{
  "rules": {
    "categories": {
      ".read": true,
      ".write": "auth != null"
    },
    "products": {
      ".read": true,
      ".write": "auth != null"
    },
    "inquiries": {
      ".read": "auth != null",
      ".write": true
    }
  }
}
```

## 3. Configure Cloudinary (product image uploads)

Product images are uploaded straight from the admin dashboard to
Cloudinary, which handles compression/optimization automatically — no
Firebase Storage needed.

1. Create a free account at https://cloudinary.com.
2. Copy your **Cloud Name** from the Dashboard.
3. Go to **Settings → Upload → Upload presets → Add upload preset**, give
   it a name, set **Signing Mode** to **Unsigned**, and save.
4. Add both values to `.env`:

```
VITE_CLOUDINARY_CLOUD_NAME=your-cloud-name
VITE_CLOUDINARY_UPLOAD_PRESET=your-preset-name
```

Uploaded images are stored under the `elheba-products` folder in your
Cloudinary media library. The admin dashboard's "Upload" button uses this;
admins can also paste a direct image URL instead if preferred.

## 4. Assets

- Replace `public/logo.png` with the official El-Heba logo (used in the
  header, mobile menu and footer).
- Add the export catalog as `public/catalog/el-heba-catalog.pdf` for the
  "Download PDF Catalog" button.
- Update the WhatsApp number and email in `src/components/Header.jsx`,
  `src/components/WhatsAppButton.jsx` and `src/components/Footer.jsx` if
  they change (currently +20 122 742 4500 / info@elhebaeg.com, per the
  brief).

## 5. Run

```bash
npm run dev
```

## 6. Build

```bash
npm run build
npm run preview
```

## Data schema (Realtime Database)

```json
{
  "categories": {
    "cat_01": {
      "id": "cat_01",
      "slug": "fresh-vegetables",
      "title_ar": "الخضروات الطازجة",
      "title_en": "Fresh Vegetables",
      "icon": "Carrot"
    }
  },
  "products": {
    "prod_01": {
      "id": "prod_01",
      "categoryId": "cat_01",
      "name_ar": "بطاطس تصدير ممتاز",
      "name_en": "Premium Export Potatoes",
      "image": "https://...",
      "gallery": ["https://...", "https://..."],
      "shortDescription_ar": "...",
      "shortDescription_en": "...",
      "packaging": "25kg Mesh bags / Jumbo Bags",
      "availabilitySeason": "January - June",
      "minOrderQuantity": "1x40ft Reefer Container",
      "origin": "Egypt",
      "storageTemp": "4-8°C"
    }
  },
  "inquiries": {
    "-Nabc123": {
      "name": "...",
      "company": "...",
      "country": "...",
      "email": "...",
      "phone": "...",
      "product": "...",
      "quantity": "...",
      "message": "...",
      "createdAt": 1730000000000
    }
  }
}
```

`icon` values in `categories` are the string names of any
[lucide-react](https://lucide.dev/icons/) icon (e.g. `Carrot`, `Apple`,
`Snowflake`, `Wheat`, `Package`) — admins can type any valid icon name in
the dashboard without a code change.

## Project structure

```
src/
  components/   Header, Footer, WhatsAppButton, QuoteModal, ProductCard,
                CategoryCard, ProductRow, ProtectedRoute, DynamicIcon
  context/      LanguageContext (AR/EN + RTL/LTR), AuthContext (Firebase Auth)
  data/         translations.js, seedCategories.js
  hooks/        useCategories.js, useProducts.js (real-time Firebase sync + CRUD)
  pages/        Home, About, Contact, CategoryPage, ProductDetails,
                AdminLogin, AdminDashboard, AdminCategories, AdminProducts
  firebase/     config.js
```
