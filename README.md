# exam-app-axv

UI/UX Dizayn (I–IV boblar) bo‘yicha zamonaviy, responsive test platformasi (React + TypeScript + Vite + Tailwind CSS).

## Imkoniyatlar
- **Katalog:** 4 bob, 16 mavzu (`1.1–4.4`), bob nazorati, aralash mashqlar va 32 savolli yakuniy mock imtihon (jami **288 ta** noyob savol).
- **Rejimlar:** *Mashq rejimi* (darhol izoh va manba bilan) va *Real imtihon rejimi* (ortga sanaydigan taymer, avtomatik yakunlash).
- **Qulayliklar:** savollar va `A/B/C/D` variantlarni aralashtirish, klaviatura boshqaruvi (`A–D` / `1–4`, `← / →`, `F`), `localStorage` dan urinishni tiklash, Light/Dark rejim.
- **Tahlil va eksport:** mavzular kesimida natija diagrammasi, savolma-savol tekshiruv, *"Faqat xatolarni qayta yechish"*, CSV va JSON yuklab olish hamda chop etish.

## Ma’lumotlar tuzilmasi
Barcha testlar statik JSON ko‘rinishida `public/data/` ichida saqlanadi (`catalog.json`, `schema.json`, `tests/bob-1..4/*.json`, `sample/1.1.sample.json`). Ma’lumot yuklash qatlami `src/lib/testLoader.ts` da ajratilgan.

## Ishga tushirish
```bash
npm install
npm run dev
```

## Production build (Vercel / Netlify)
```bash
npm run build
```
Build chiqish papkasi: `dist/`.
