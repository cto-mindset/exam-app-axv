# exam-app-axv — UI/UX Test va Qo‘llanmalar Platformasi

UI/UX Dizayn (I–IV boblar) bo‘yicha **288 ta test savoli** va **16 ta mavzu qo‘llanmasini** o‘z ichiga olgan zamonaviy, responsive veb-platforma (React 19 + TypeScript + Vite 6 + Tailwind CSS v4).

## Imkoniyatlar
- **Test katalogi:** 4 bob, 16 mavzu (`1.1–4.4`), bob nazorati, aralash mashqlar va 32 savolli yakuniy mock imtihon (**288 ta** noyob savol).
- **Mavzu qo‘llanmalari:** 16 ta mavzu bo‘yicha qisqa xulosa, asosiy nuqtalar, taqqoslashlar, amaliy misollar, ko‘p uchraydigan xatolar, `localStorage` da saqlanadigan mini-vazifa cheklisti va atamalar lug‘ati.
- **Rejimlar:**
  - *Mashq rejimi* — javobdan so‘ng darhol izoh, manba va **Qo‘llanma** paneli (slide-over / mobil bottom sheet).
  - *Real imtihon rejimi* — ortga sanaydigan taymer, avtomatik yakunlash (qo‘llanma tugmasi va paneli to‘liq yashiriladi).
- **Qulayliklar:** savollar va `A/B/C/D` variantlarni aralashtirish (to‘g‘ri javob kuzatuvi bilan), klaviatura boshqaruvi (`A–D` / `1–4`, `← / →`, `F`, `Esc`), `localStorage` dan urinishni tiklash, apostroflarga sezgir qidiruv, Light/Dark rejim va `390px` mobil moslashuv.
- **Natija va eksport:** mavzular kesimida natija diagrammasi, savolma-savol tahlil, *"Faqat xatolarni qayta yechish"*, CSV (UTF-8 BOM), JSON yuklab olish va chop etish.

## Papka tuzilmasi
```text
app/
├── public/data/
│   ├── catalog.json          # Bob, mavzu, preset va qo‘llanma havolalari
│   ├── schema.json           # Test JSON sxemasi
│   ├── sample/               # 1.1 namuna savollari
│   ├── tests/bob-1..4/       # 16 ta mavzu test JSON fayllari (288 savol)
│   └── guides/
│       ├── schema.json       # Qo‘llanma JSON sxemasi
│       └── bob-1..4/         # 16 ta mavzu qo‘llanma JSON fayllari
└── src/
    ├── lib/
    │   ├── testLoader.ts     # Testlarni kesh + AbortController bilan yuklash
    │   ├── guideLoader.ts    # Qo‘llanmalarni lazy yuklash va keshlash
    │   ├── storage.ts        # Xavfsiz localStorage (try/catch + validatsiya)
    │   ├── shuffle.ts        # Savol/variant aralashtirish
    │   ├── format.ts         # Formatlash va o‘zbekcha qidiruv normallashtirish
    │   └── export.ts         # CSV / JSON eksport
    └── components/           # CatalogView, GuidesView, PreTestView, ExamView, ResultView
```

## Lokal ishga tushirish
```bash
npm install
npm run dev
```

Tekshiruv va ishlab chiqarish yig‘ilishi:
```bash
npx tsc --noEmit
npm run build
```

## QA validator skriptlari (asosiy loyiha ildizidan)
```bash
python scripts/validate_tests.py --strict
python scripts/validate_guides.py --strict
```

## Statik deploy (Cloudflare Pages / Vercel)
- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Root directory:** `app` (agar butun monorepo ulangan bo‘lsa) yoki `/` (agar faqat `app/` repozitoriysi ulangan bo‘lsa).
