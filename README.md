# BOZOR — Milliy Marketplace (1250+ mahsulot, tez, chiroyli)

Admin **yo'q** — faqat xaridor uchun toza, tez, chiroyli do'kon. 1250+ mahsulot, filter, qidiruv, savat, sevimlilar — hammasi `localStorage` + generatsiya bilan frontend-only.

## ✨ Nima yangilandi (siz so'ragan)
- **Admin olib tashlandi** — /admin yo'llari, layout, sahifalar to'liq o'chirildi, ortiqcha kod yo'q
- **1250 mahsulot** — `src/data/mockData.js` da `mulberry32` seeded generator (10 kategoriya × 125 brend × 1250 mahsulot), har safar bir xil lekin xilma-xil
- **Tezlash**: `React.memo(ProductCard)`, `useMemo` + `Map` lookup, `useCallback`, `loading="lazy" decoding="async"`, pagination **24** ta/sahifa (≈52 sahifa), `HashRouter` (GH Pages reload 404 yo'q), `contain:layout` CSS
- **Chiroyli**: glass header (blur 16px + saturate), gradient hero, yellow kicker, 22px radius, hover lift, uzum #7000ff + #ffe500
- **GitHub Pages tayyor**: `vite.config.js` `base:'./'`, `.github/workflows/deploy.yml`, `.nojekyll`, `HashRouter`

## 📦 Struktura
```
src/
  data/mockData.js        # 1250 mahsulot generator (seed 42)
  components/ Header, ProductCard (memo), Footer, ProtectedRoute
  pages/ Home, Products (24/p), ProductDetails, Cart, Checkout, Login, Register, Profile, Favorites
  context/ Auth (sodda), Cart (Map), Favorite
  hooks/ useDebounce
  App.jsx                 # HashRouter — admin yo'q
```

## 🚀 Ishga tushirish
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ — 1250 mahsulot bilan ~79kb gzip
npm run preview
```

## 🌐 GitHub ga joylash (2 usul)

### 1) Avtomatik (tavsiya) — GitHub Actions
```bash
git init
git add .
git commit -m "bozor 1250 fast"
git branch -M main
git remote add origin https://github.com/SIZNI_USERNAME/bozor-market.git
git push -u origin main
# keyin repo -> Settings -> Pages -> Source: GitHub Actions
# push qilganda avtomatik build -> https://SIZNI_USERNAME.github.io/bozor-market/
```

### 2) Qo'lda — gh-pages
```bash
npm i -D gh-pages
npm run deploy  # dist ni gh-pages branch ga push qiladi
# Settings -> Pages -> Branch: gh-pages / root
```

> `HashRouter` ishlatilgani uchun `https://.../#/products` kabi linklar GH Pages da 404 bermaydi.
> `vite.config.js` da `base:'./'` — istalgan repo nomida ishlaydi (user.github.io/repo).

## ⚡ Tezlik eslatmalari
- Filtrlash `useMemo` bilan — 1250 ta ichidan 1-2ms
- `productMap = new Map(id->product)` — savat hydrate O(1)
- Rasm `loading="lazy"` — faqat ko'rinayotgan 24 ta yuklanadi
- Pagination 7 ta raqam + … — 52 sahifani bir qatorga sig'diradi

## 🎨 Dizayn tokenlari
`--violet:#7000ff`, `--yellow:#ffe500`, `--bg:#f6f5fb`, `radius:18-28px`, `glass: rgba(255,255,255,.86) blur 16px`

## 🔍 Qidiruv va filter
`?search=iphone&category=phones&brand=Apple&minPrice=1000000&sort=price_asc&discount=true&inStock=true&page=2`

---
© 2026 BOZOR market • frontend-only • 1250 mahsulot • tez va chiroyli
