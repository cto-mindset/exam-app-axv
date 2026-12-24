import type { DiagramSpec } from './TopicDiagram';

export const BOB12_DIAGRAMS: Record<string, DiagramSpec> = {
  '1.1': {
    title: 'UX, UI va biznes maqsadlari uyg‘unligi',
    caption:
      'Samarali mahsulot foydalanuvchi ehtiyoji (UX), biznes natijasi va tushunarli interfeys (UI) kesishgan nuqtada shakllanadi.',
    render: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 300"
        role="img"
        aria-label="UX, UI va biznes maqsadlari kesishmasi va ularning strategik natijalarga bog‘lanish sxemasi"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        <defs>
          <marker
            id="arrow-1-1"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Subtle frame around Venn zone */}
        <rect
          x="16"
          y="16"
          width="344"
          height="268"
          rx="12"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="32"
          y="38"
          fill="var(--text-muted)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.08em"
          fontFamily="var(--font-mono)"
        >
          STRATEGIK KESISHMA
        </text>

        {/* Circle 1: UX / Foydalanuvchi */}
        <circle
          cx="188"
          cy="118"
          r="72"
          fill="var(--accent-soft)"
          fillOpacity="0.78"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        {/* Circle 2: Biznes maqsadlari */}
        <circle
          cx="138"
          cy="194"
          r="72"
          fill="var(--success-soft)"
          fillOpacity="0.78"
          stroke="var(--success)"
          strokeWidth="1.5"
        />
        {/* Circle 3: UI / Interfeys */}
        <circle
          cx="238"
          cy="194"
          r="72"
          fill="var(--warning-soft)"
          fillOpacity="0.78"
          stroke="var(--warning)"
          strokeWidth="1.5"
        />

        {/* Labels inside circles (kept clear of overlap) */}
        <text
          x="188"
          y="82"
          textAnchor="middle"
          fill="var(--accent-fg)"
          fontSize="12"
          fontWeight="700"
        >
          UX
        </text>
        <text
          x="188"
          y="99"
          textAnchor="middle"
          fill="var(--text-secondary)"
          fontSize="10.5"
          fontWeight="500"
        >
          Foydalanuvchi ehtiyoji
        </text>

        <text
          x="114"
          y="206"
          textAnchor="middle"
          fill="var(--success-fg)"
          fontSize="11.5"
          fontWeight="700"
        >
          Biznes
        </text>
        <text
          x="114"
          y="222"
          textAnchor="middle"
          fill="var(--text-secondary)"
          fontSize="10"
          fontWeight="500"
        >
          Sotuv va o‘sish
        </text>

        <text
          x="262"
          y="206"
          textAnchor="middle"
          fill="var(--warning-fg)"
          fontSize="11.5"
          fontWeight="700"
        >
          UI
        </text>
        <text
          x="259"
          y="222"
          textAnchor="middle"
          fill="var(--text-secondary)"
          fontSize="10"
          fontWeight="500"
        >
          Qulay interfeys
        </text>

        {/* Center intersection badge */}
        <rect
          x="146"
          y="153"
          width="84"
          height="28"
          rx="14"
          fill="var(--accent)"
          stroke="var(--surface)"
          strokeWidth="2"
        />
        <text
          x="188"
          y="171"
          textAnchor="middle"
          fill="var(--accent-on)"
          fontSize="10.5"
          fontWeight="700"
        >
          Uyg‘unlik
        </text>

        {/* Connector arrow from Venn to outcomes */}
        <line
          x1="362"
          y1="152"
          x2="412"
          y2="152"
          stroke="var(--accent)"
          strokeWidth="1.75"
          markerEnd="url(#arrow-1-1)"
        />
        <text
          x="388"
          y="142"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          NATIJA
        </text>

        {/* Right column: 3 Strategic Outcomes */}
        <text
          x="424"
          y="36"
          fill="var(--text-muted)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.08em"
          fontFamily="var(--font-mono)"
        >
          BIZNES SAMARADORLIGI
        </text>

        {/* Card 1 */}
        <rect
          x="424"
          y="48"
          width="280"
          height="66"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="424" y="48" width="5" height="66" rx="2.5" fill="var(--accent)" />
        <text x="444" y="70" fill="var(--text)" fontSize="12" fontWeight="700">
          Qulay qidiruv paneli
        </text>
        <text x="444" y="88" fill="var(--text-secondary)" fontSize="11">
          Mahsulotni tez topish → savatga qo‘shish
        </text>
        <text
          x="444"
          y="104"
          fill="var(--accent-fg)"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          KONVERSIYA OSHISHI
        </text>

        {/* Card 2 */}
        <rect
          x="424"
          y="128"
          width="280"
          height="66"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="424" y="128" width="5" height="66" rx="2.5" fill="var(--success)" />
        <text x="444" y="150" fill="var(--text)" fontSize="12" fontWeight="700">
          Aniq «Savatga qo‘shish» tugmasi
        </text>
        <text x="444" y="168" fill="var(--text-secondary)" fontSize="11">
          Kamroq ikkilanish → ko‘proq buyurtma
        </text>
        <text
          x="444"
          y="184"
          fill="var(--success-fg)"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          SOTUVLAR O‘SISHI
        </text>

        {/* Card 3 */}
        <rect
          x="424"
          y="208"
          width="280"
          height="66"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="424" y="208" width="5" height="66" rx="2.5" fill="var(--warning)" />
        <text x="444" y="230" fill="var(--text)" fontSize="12" fontWeight="700">
          Soddalashtirilgan checkout
        </text>
        <text x="444" y="248" fill="var(--text-secondary)" fontSize="11">
          Kamroq harakat → xaridni yakunlash
        </text>
        <text
          x="444"
          y="264"
          fill="var(--warning-fg)"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          RETENTION VA ISHONCH
        </text>
      </svg>
    ),
  },

  '1.2': {
    title: 'User-Centered Design (UCD) siklik jarayoni',
    caption:
      'UCD jarayonida foydalanuvchi har bir bosqich markazida turadi; sinov natijalari orqali dizayn qayta takomillashtiriladi.',
    render: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 300"
        role="img"
        aria-label="Foydalanuvchiga yo‘naltirilgan dizayn (UCD) to‘rt bosqichli siklik iteratsiya sxemasi"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        <defs>
          <marker
            id="arrow-1-2"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--text-muted)" />
          </marker>
          <marker
            id="arrow-1-2-accent"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Subtle radial guide lines connecting 4 cards to center */}
        <line
          x1="256"
          y1="108"
          x2="314"
          y2="130"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />
        <line
          x1="464"
          y1="108"
          x2="406"
          y2="130"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />
        <line
          x1="464"
          y1="192"
          x2="406"
          y2="170"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />
        <line
          x1="256"
          y1="192"
          x2="314"
          y2="170"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />

        {/* Center hub: Foydalanuvchi */}
        <circle
          cx="360"
          cy="150"
          r="56"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <circle
          cx="360"
          cy="150"
          r="48"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="1.75"
        />
        {/* Minimal geometric user icon */}
        <circle cx="360" cy="130" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        <path
          d="M 346 149 C 346 142, 374 142, 374 149"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <text
          x="360"
          y="165"
          textAnchor="middle"
          fill="var(--text)"
          fontSize="11"
          fontWeight="700"
        >
          Foydalanuvchi
        </text>
        <text
          x="360"
          y="179"
          textAnchor="middle"
          fill="var(--accent-fg)"
          fontSize="9"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          MARKAZDA
        </text>

        {/* Stage 01: Tadqiqot (Top-Left) */}
        <rect
          x="52"
          y="34"
          width="216"
          height="78"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="66" y="47" width="26" height="18" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1" />
        <text x="79" y="59.5" textAnchor="middle" fill="var(--accent-fg)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
          01
        </text>
        <text x="100" y="61" fill="var(--text)" fontSize="13" fontWeight="700">
          Tadqiqot
        </text>
        <text x="66" y="81" fill="var(--text-secondary)" fontSize="11">
          Muammoni aniqlash, intervyu,
        </text>
        <text x="66" y="96" fill="var(--text-secondary)" fontSize="11">
          so‘rovnoma, kuzatish va tahlil
        </text>

        {/* Stage 02: Loyihalash (Top-Right) */}
        <rect
          x="452"
          y="34"
          width="216"
          height="78"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="466" y="47" width="26" height="18" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1" />
        <text x="479" y="59.5" textAnchor="middle" fill="var(--accent-fg)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
          02
        </text>
        <text x="500" y="61" fill="var(--text)" fontSize="13" fontWeight="700">
          Loyihalash
        </text>
        <text x="466" y="81" fill="var(--text-secondary)" fontSize="11">
          Persona, empatiya xaritasi va
        </text>
        <text x="466" y="96" fill="var(--text-secondary)" fontSize="11">
          asosiy yechim g‘oyalari
        </text>

        {/* Stage 03: Prototiplash (Bottom-Right) */}
        <rect
          x="452"
          y="188"
          width="216"
          height="78"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="466" y="201" width="26" height="18" rx="5" fill="var(--warning-soft)" stroke="var(--warning-border)" strokeWidth="1" />
        <text x="479" y="213.5" textAnchor="middle" fill="var(--warning-fg)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
          03
        </text>
        <text x="500" y="215" fill="var(--text)" fontSize="13" fontWeight="700">
          Prototiplash
        </text>
        <text x="466" y="235" fill="var(--text-secondary)" fontSize="11">
          Sodda Wireframe va interaktiv
        </text>
        <text x="466" y="250" fill="var(--text-secondary)" fontSize="11">
          oqim maketini tayyorlash
        </text>

        {/* Stage 04: Testlash (Bottom-Left) */}
        <rect
          x="52"
          y="188"
          width="216"
          height="78"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="66" y="201" width="26" height="18" rx="5" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1" />
        <text x="79" y="213.5" textAnchor="middle" fill="var(--success-fg)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
          04
        </text>
        <text x="100" y="215" fill="var(--text)" fontSize="13" fontWeight="700">
          Testlash
        </text>
        <text x="66" y="235" fill="var(--text-secondary)" fontSize="11">
          Foydalanuvchilar bilan sinov,
        </text>
        <text x="66" y="250" fill="var(--text-secondary)" fontSize="11">
          fikr yig‘ish va yaxshilash
        </text>

        {/* Arrows connecting stages clockwise */}
        {/* 01 -> 02 */}
        <line
          x1="274"
          y1="73"
          x2="444"
          y2="73"
          stroke="var(--text-muted)"
          strokeWidth="1.5"
          markerEnd="url(#arrow-1-2)"
        />
        <rect x="316" y="59" width="88" height="20" rx="10" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="360" y="72.5" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontWeight="600">
          Tahlil natijasi
        </text>

        {/* 02 -> 03 */}
        <line
          x1="560"
          y1="118"
          x2="560"
          y2="180"
          stroke="var(--text-muted)"
          strokeWidth="1.5"
          markerEnd="url(#arrow-1-2)"
        />
        <rect x="572" y="139" width="96" height="22" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="620" y="153.5" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontWeight="600">
          Maketga o‘tish
        </text>

        {/* 03 -> 04 */}
        <line
          x1="446"
          y1="227"
          x2="276"
          y2="227"
          stroke="var(--text-muted)"
          strokeWidth="1.5"
          markerEnd="url(#arrow-1-2)"
        />
        <rect x="316" y="217" width="88" height="20" rx="10" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="360" y="230.5" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontWeight="600">
          Sinovga berish
        </text>

        {/* 04 -> 01 (Iteration feedback loop) */}
        <line
          x1="160"
          y1="182"
          x2="160"
          y2="120"
          stroke="var(--accent)"
          strokeWidth="1.75"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-1-2-accent)"
        />
        <rect x="52" y="139" width="96" height="22" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1" />
        <text x="100" y="153.5" textAnchor="middle" fill="var(--accent-fg)" fontSize="9.5" fontWeight="700">
          Iteratsiya ↻
        </text>
      </svg>
    ),
  },

  '1.3': {
    title: 'Interfeys dizaynining 3 ta asosiy tamoyili',
    caption:
      'Har bir sahifa usability, accessibility va simplicity mezonlari asosida tekshiriladi va soddalashtirilgan Wireframe shaklida qayta loyihalanadi.',
    render: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 298"
        role="img"
        aria-label="Interfeys dizaynining uchta asosiy tamoyili: usability, accessibility va simplicity ustunlari sxemasi"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        {/* Top Capstone */}
        <rect
          x="196"
          y="16"
          width="328"
          height="44"
          rx="10"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeWidth="1.5"
        />
        <text
          x="360"
          y="36"
          textAnchor="middle"
          fill="var(--text)"
          fontSize="13"
          fontWeight="700"
        >
          Sifatli interfeys dizayni
        </text>
        <text
          x="360"
          y="51"
          textAnchor="middle"
          fill="var(--accent-fg)"
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          3 ASOSIY TAMOYIL
        </text>

        {/* Orthogonal branches */}
        <path
          d="M 360 60 L 360 74 M 130 74 L 590 74 M 130 74 L 130 88 M 360 74 L 360 88 M 590 74 L 590 88"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />
        <circle cx="130" cy="88" r="3" fill="var(--accent)" />
        <circle cx="360" cy="88" r="3" fill="var(--success)" />
        <circle cx="590" cy="88" r="3" fill="var(--warning)" />

        {/* Pillar 1: Usability */}
        <rect
          x="24"
          y="92"
          width="212"
          height="142"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="24" y="92" width="212" height="5" rx="2.5" fill="var(--accent)" />
        <text x="40" y="116" fill="var(--accent-fg)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          01 · TAMOYIL
        </text>
        <text x="40" y="135" fill="var(--text)" fontSize="13.5" fontWeight="700">
          Usability
        </text>
        <text x="40" y="150" fill="var(--text-muted)" fontSize="10.5">
          Foydalanishga yaroqlilik
        </text>
        <line x1="40" y1="160" x2="220" y2="160" stroke="var(--border)" strokeWidth="1" />
        <circle cx="46" cy="177" r="2.5" fill="var(--accent)" />
        <text x="56" y="180.5" fill="var(--text-secondary)" fontSize="11">Mahsulotni tez topish</text>
        <circle cx="46" cy="197" r="2.5" fill="var(--accent)" />
        <text x="56" y="200.5" fill="var(--text-secondary)" fontSize="11">Aniq savat tugmasi</text>
        <circle cx="46" cy="217" r="2.5" fill="var(--accent)" />
        <text x="56" y="220.5" fill="var(--text-secondary)" fontSize="11">Tushunarli navigatsiya</text>

        {/* Pillar 2: Accessibility */}
        <rect
          x="254"
          y="92"
          width="212"
          height="142"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="254" y="92" width="212" height="5" rx="2.5" fill="var(--success)" />
        <text x="270" y="116" fill="var(--success-fg)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          02 · TAMOYIL
        </text>
        <text x="270" y="135" fill="var(--text)" fontSize="13.5" fontWeight="700">
          Accessibility
        </text>
        <text x="270" y="150" fill="var(--text-muted)" fontSize="10.5">
          Qulaylik (barcha uchun)
        </text>
        <line x1="270" y1="160" x2="450" y2="160" stroke="var(--border)" strokeWidth="1" />
        <circle cx="276" cy="177" r="2.5" fill="var(--success)" />
        <text x="286" y="180.5" fill="var(--text-secondary)" fontSize="11">O‘qiladigan matn va kontrast</text>
        <circle cx="276" cy="197" r="2.5" fill="var(--success)" />
        <text x="286" y="200.5" fill="var(--text-secondary)" fontSize="11">Klaviatura boshqaruvi</text>
        <circle cx="276" cy="217" r="2.5" fill="var(--success)" />
        <text x="286" y="220.5" fill="var(--text-secondary)" fontSize="11">Rasmlarda alt text</text>

        {/* Pillar 3: Simplicity */}
        <rect
          x="484"
          y="92"
          width="212"
          height="142"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="484" y="92" width="212" height="5" rx="2.5" fill="var(--warning)" />
        <text x="500" y="116" fill="var(--warning-fg)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          03 · TAMOYIL
        </text>
        <text x="500" y="135" fill="var(--text)" fontSize="13.5" fontWeight="700">
          Simplicity
        </text>
        <text x="500" y="150" fill="var(--text-muted)" fontSize="10.5">
          Oddiylik va aniqlik
        </text>
        <line x1="500" y1="160" x2="680" y2="160" stroke="var(--border)" strokeWidth="1" />
        <circle cx="506" cy="177" r="2.5" fill="var(--warning)" />
        <text x="516" y="180.5" fill="var(--text-secondary)" fontSize="11">Ortiqcha bannerlarsiz</text>
        <circle cx="506" cy="197" r="2.5" fill="var(--warning)" />
        <text x="516" y="200.5" fill="var(--text-secondary)" fontSize="11">Kam va aniq matnlar</text>
        <circle cx="506" cy="217" r="2.5" fill="var(--warning)" />
        <text x="516" y="220.5" fill="var(--text-secondary)" fontSize="11">Takroriy tugmalarsiz</text>

        {/* Bottom foundation bar */}
        <rect
          x="24"
          y="250"
          width="672"
          height="32"
          rx="8"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="360"
          y="270"
          textAnchor="middle"
          fill="var(--text-secondary)"
          fontSize="11"
          fontWeight="600"
        >
          Sahifani tanlash  →  Kamchiliklar jadvali  →  Yechim belgilash  →  Wireframe qayta dizayn
        </text>
      </svg>
    ),
  },

  '1.4': {
    title: 'Veb-ilova foydalanuvchi yo‘li (User Journey)',
    caption:
      'Kirish nuqtasidan buyurtmani tasdiqlashgacha bo‘lgan har bir bosqichda foydalanuvchi harakati, maqsadi va yaxshilash imkoniyatlari tahlil qilinadi.',
    render: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 288"
        role="img"
        aria-label="Veb-ilovada foydalanuvchi yo‘li: Kirish, Qidirish, Savat, To‘lov va Tasdiq bosqichlari sxemasi"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        <defs>
          <marker
            id="arrow-1-4"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--text-muted)" />
          </marker>
        </defs>

        {/* Entry points bar */}
        <text x="24" y="30" fill="var(--text-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
          KIRISH NUQTALARI:
        </text>
        <rect x="148" y="16" width="66" height="21" rx="10.5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="181" y="30" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="500">Google</text>

        <rect x="222" y="16" width="110" height="21" rx="10.5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="277" y="30" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="500">Ijtimoiy tarmoq</text>

        <rect x="340" y="16" width="76" height="21" rx="10.5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="378" y="30" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="500">Reklama</text>

        <rect x="424" y="16" width="112" height="21" rx="10.5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="480" y="30" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="500">To‘g‘ri manzil</text>

        {/* Arrow from entry bar down into step 1 */}
        <path
          d="M 181 37 L 181 46 L 84 46 L 84 54"
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth="1.25"
          markerEnd="url(#arrow-1-4)"
        />

        {/* 5 Stage Header Nodes (w=120, gap=18, start x=24) */}
        {[
          {
            x: 24,
            num: '01',
            title: 'Kirish',
            action1: 'Havola orqali',
            action2: 'saytga kirish',
            goal1: 'Tez yuklanish',
            goal2: 'va ishonch',
            bar: 'var(--accent)',
          },
          {
            x: 162,
            num: '02',
            title: 'Qidirish',
            action1: 'Qidiruv, filtr,',
            action2: 'mahsulot ko‘rish',
            goal1: 'Mos mahsulotni',
            goal2: 'tez topish',
            bar: 'var(--accent)',
          },
          {
            x: 300,
            num: '03',
            title: 'Savat',
            action1: 'Savatga qo‘shish,',
            action2: 'summani ko‘rish',
            goal1: 'Aniq narx va',
            goal2: 'qulay tanlov',
            bar: 'var(--accent)',
          },
          {
            x: 438,
            num: '04',
            title: 'To‘lov',
            action1: 'Manzil va to‘lov',
            action2: 'ma’lumotlari',
            goal1: 'Sodda va tez',
            goal2: 'checkout',
            bar: 'var(--warning)',
          },
          {
            x: 576,
            num: '05',
            title: 'Tasdiq',
            action1: 'Buyurtmani',
            action2: 'yakunlash',
            goal1: 'Buyurtma raqami',
            goal2: 'va status',
            bar: 'var(--success)',
          },
        ].map((step, idx) => (
          <g key={step.num}>
            {/* Step header */}
            <rect
              x={step.x}
              y="58"
              width="120"
              height="44"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />
            <rect x={step.x} y="58" width="120" height="4" rx="2" fill={step.bar} />
            <text
              x={step.x + 12}
              y="84"
              fill="var(--text-muted)"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {step.num}
            </text>
            <text
              x={step.x + 34}
              y="84"
              fill="var(--text)"
              fontSize="12.5"
              fontWeight="700"
            >
              {step.title}
            </text>

            {/* Connecting arrow to next step */}
            {idx < 4 && (
              <line
                x1={step.x + 121}
                y1="80"
                x2={step.x + 135}
                y2="80"
                stroke="var(--text-muted)"
                strokeWidth="1.5"
                markerEnd="url(#arrow-1-4)"
              />
            )}

            {/* Vertical dashed connectors */}
            <line
              x1={step.x + 60}
              y1="102"
              x2={step.x + 60}
              y2="114"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
              strokeDasharray="2 2"
            />

            {/* Action card */}
            <rect
              x={step.x}
              y="114"
              width="120"
              height="62"
              rx="8"
              fill="var(--surface-subtle)"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <text
              x={step.x + 10}
              y="130"
              fill="var(--text-muted)"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              HARAKAT
            </text>
            <text x={step.x + 10} y="148" fill="var(--text-secondary)" fontSize="10.5">
              {step.action1}
            </text>
            <text x={step.x + 10} y="163" fill="var(--text-secondary)" fontSize="10.5">
              {step.action2}
            </text>

            {/* Goal card */}
            <rect
              x={step.x}
              y="184"
              width="120"
              height="56"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <text
              x={step.x + 10}
              y="200"
              fill="var(--accent-fg)"
              fontSize="9"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              MAQSAD
            </text>
            <text x={step.x + 10} y="216" fill="var(--text)" fontSize="10.5" fontWeight="500">
              {step.goal1}
            </text>
            <text x={step.x + 10} y="230" fill="var(--text)" fontSize="10.5" fontWeight="500">
              {step.goal2}
            </text>
          </g>
        ))}

        {/* Bottom analysis note strip */}
        <rect
          x="24"
          y="252"
          width="672"
          height="24"
          rx="6"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeWidth="1"
        />
        <text
          x="360"
          y="268"
          textAnchor="middle"
          fill="var(--accent-fg)"
          fontSize="10.5"
          fontWeight="600"
        >
          Har bir bosqichda holat (qulaylik / tushunmovchilik) va yaxshilash imkoniyatlari belgilanadi
        </text>
      </svg>
    ),
  },

  '2.1': {
    title: 'UX tadqiqot usullari taqqoslash matritsasi',
    caption:
      'Intervyu chuqur sabablarni, so‘rovnoma keng tendensiyalarni, kuzatish esa foydalanuvchi aytmagan real qiyinchiliklarni ochib beradi.',
    render: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 304"
        role="img"
        aria-label="UX tadqiqot usullari: intervyu, so‘rovnoma va kuzatish bo‘yicha taqqoslash matritsasi"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        {/* Header Row */}
        <rect
          x="24"
          y="18"
          width="132"
          height="56"
          rx="8"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text
          x="90"
          y="50"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          letterSpacing="0.06em"
        >
          MEZON
        </text>

        {/* Col 1: Intervyu */}
        <rect
          x="166"
          y="18"
          width="170"
          height="56"
          rx="8"
          fill="var(--surface)"
          stroke="var(--accent-border)"
          strokeWidth="1.25"
        />
        <rect x="166" y="18" width="170" height="4" rx="2" fill="var(--accent)" />
        <text x="251" y="42" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
          Intervyu
        </text>
        <rect x="197" y="49" width="108" height="17" rx="8.5" fill="var(--accent-soft)" />
        <text x="251" y="61" textAnchor="middle" fill="var(--accent-fg)" fontSize="9.5" fontWeight="700">
          Sifatli · Chuqur
        </text>

        {/* Col 2: So‘rovnoma */}
        <rect
          x="346"
          y="18"
          width="170"
          height="56"
          rx="8"
          fill="var(--surface)"
          stroke="var(--success-border)"
          strokeWidth="1.25"
        />
        <rect x="346" y="18" width="170" height="4" rx="2" fill="var(--success)" />
        <text x="431" y="42" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
          So‘rovnoma
        </text>
        <rect x="377" y="49" width="108" height="17" rx="8.5" fill="var(--success-soft)" />
        <text x="431" y="61" textAnchor="middle" fill="var(--success-fg)" fontSize="9.5" fontWeight="700">
          Miqdoriy · Keng
        </text>

        {/* Col 3: Kuzatish */}
        <rect
          x="526"
          y="18"
          width="170"
          height="56"
          rx="8"
          fill="var(--surface)"
          stroke="var(--warning-border)"
          strokeWidth="1.25"
        />
        <rect x="526" y="18" width="170" height="4" rx="2" fill="var(--warning)" />
        <text x="611" y="42" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
          Kuzatish
        </text>
        <rect x="557" y="49" width="108" height="17" rx="8.5" fill="var(--warning-soft)" />
        <text x="611" y="61" textAnchor="middle" fill="var(--warning-fg)" fontSize="9.5" fontWeight="700">
          Real harakat
        </text>

        {/* Matrix Body Rows */}
        {[
          {
            y: 82,
            label1: 'Qamrov va',
            label2: 'shakl',
            c1: ['2–3 nafar ishtirokchi', 'bevosita muloqot'],
            c2: ['Ko‘pchilik orasida', '5–6 ta qisqa savol'],
            c3: ['Aniq vazifa berib', 'amalda kuzatish'],
          },
          {
            y: 136,
            label1: 'Asosiy',
            label2: 'maqsad',
            c1: ['Fikr, tajriba va', 'sababni tushunish'],
            c2: ['Umumiy tendensiya', 'va asosiy muammo'],
            c3: ['Aytilmagan xato va', 'sarflangan vaqt'],
          },
          {
            y: 190,
            label1: 'Nima',
            label2: 'beradi?',
            c1: ['Chuqur pain point', 'va takliflar'],
            c2: ['«Ha / Qisman / Yo‘q»', 'statistikasi'],
            c3: ['UI ko‘rinmasligi,', 'CTA joylashuvi'],
          },
          {
            y: 244,
            label1: 'Qachon',
            label2: 'ishlatiladi?',
            c1: ['Muammo sababini', 'izlashda'],
            c2: ['Tendensiyani', 'tasdiqlashda'],
            c3: ['Dizayndan oldin', 'yoki sinovda'],
          },
        ].map((row, rowIdx) => (
          <g key={row.label1}>
            {/* Row Label */}
            <rect
              x="24"
              y={row.y}
              width="132"
              height="46"
              rx="8"
              fill="var(--surface-subtle)"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <text x="38" y={row.y + 20} fill="var(--text)" fontSize="11" fontWeight="700">
              {row.label1}
            </text>
            <text x="38" y={row.y + 34} fill="var(--text)" fontSize="11" fontWeight="700">
              {row.label2}
            </text>

            {/* Cells */}
            {[
              { x: 166, lines: row.c1 },
              { x: 346, lines: row.c2 },
              { x: 526, lines: row.c3 },
            ].map((cell) => (
              <g key={cell.x}>
                <rect
                  x={cell.x}
                  y={row.y}
                  width="170"
                  height="46"
                  rx="8"
                  fill={rowIdx % 2 === 0 ? 'var(--surface)' : 'var(--surface-subtle)'}
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <text
                  x={cell.x + 85}
                  y={row.y + 20}
                  textAnchor="middle"
                  fill="var(--text)"
                  fontSize="10.5"
                  fontWeight="500"
                >
                  {cell.lines[0]}
                </text>
                <text
                  x={cell.x + 85}
                  y={row.y + 35}
                  textAnchor="middle"
                  fill="var(--text-secondary)"
                  fontSize="10.5"
                >
                  {cell.lines[1]}
                </text>
              </g>
            ))}
          </g>
        ))}
      </svg>
    ),
  },

  '2.2': {
    title: 'Persona va empatiya xaritasi sxemasi',
    caption:
      'Markazdagi shartli foydalanuvchi profili atrofida 4 ta empatiya kvadranti hamda og‘riq (Pain) va kutilgan natija (Gain) jamlanadi.',
    render: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 326"
        role="img"
        aria-label="Markazda shartli foydalanuvchi profili va to‘rtta empatiya kvadranti hamda Pain va Gain bo‘limlari sxemasi"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        {/* Top-Left: O‘ylaydi va his qiladi */}
        <rect
          x="24"
          y="20"
          width="328"
          height="108"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="40" y="34" width="142" height="19" rx="5" fill="var(--accent-soft)" />
        <text x="48" y="47" fill="var(--accent-fg)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          O‘YLAYDI VA HIS QILADI
        </text>
        <text x="40" y="72" fill="var(--text-secondary)" fontSize="11">
          • Qidiruv tez ishlaydimi?
        </text>
        <text x="40" y="90" fill="var(--text-secondary)" fontSize="11">
          • Narx va yetkazish ishonchlimi?
        </text>
        <text x="40" y="108" fill="var(--text-secondary)" fontSize="11">
          • Jarayon ortiqcha cho‘zilmaydimi?
        </text>

        {/* Top-Right: Ko‘radi */}
        <rect
          x="368"
          y="20"
          width="328"
          height="108"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="448" y="34" width="70" height="19" rx="5" fill="var(--accent-soft)" />
        <text x="456" y="47" fill="var(--accent-fg)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          KO‘RADI
        </text>
        <text x="448" y="72" fill="var(--text-secondary)" fontSize="11">
          • Mahsulot kartalari va narxlar
        </text>
        <text x="448" y="90" fill="var(--text-secondary)" fontSize="11">
          • Filtr, sort va CTA tugmalar
        </text>
        <text x="448" y="108" fill="var(--text-secondary)" fontSize="11">
          • Ijtimoiy tarmoqdagi takliflar
        </text>

        {/* Bottom-Left: Eshitadi */}
        <rect
          x="24"
          y="140"
          width="328"
          height="108"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="40" y="154" width="76" height="19" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="48" y="167" fill="var(--text-secondary)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          ESHITADI
        </text>
        <text x="40" y="192" fill="var(--text-secondary)" fontSize="11">
          • Do‘stlar va tanishlar tavsiyasi
        </text>
        <text x="40" y="210" fill="var(--text-secondary)" fontSize="11">
          • Xaridor sharhlari va reyting
        </text>
        <text x="40" y="228" fill="var(--text-secondary)" fontSize="11">
          • Kafolat va yetkazish fikrlari
        </text>

        {/* Bottom-Right: Aytadi va qiladi */}
        <rect
          x="368"
          y="140"
          width="328"
          height="108"
          rx="10"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <rect x="448" y="154" width="118" height="19" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
        <text x="456" y="167" fill="var(--text-secondary)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          AYTADI VA QILADI
        </text>
        <text x="448" y="192" fill="var(--text-secondary)" fontSize="11">
          • Nom yozib qidiradi, solishtiradi
        </text>
        <text x="448" y="210" fill="var(--text-secondary)" fontSize="11">
          • Filtr topolmasa scroll qiladi
        </text>
        <text x="448" y="228" fill="var(--text-secondary)" fontSize="11">
          • To‘lov uzun bo‘lsa tark etadi
        </text>

        {/* Center Persona Card (no personal names) */}
        <rect
          x="288"
          y="80"
          width="144"
          height="108"
          rx="14"
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <circle
          cx="360"
          cy="108"
          r="18"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeWidth="1.5"
        />
        <circle cx="360" cy="103" r="5.5" fill="var(--accent)" />
        <path
          d="M 350 117 C 350 111.5, 370 111.5, 370 117"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <text
          x="360"
          y="144"
          textAnchor="middle"
          fill="var(--text)"
          fontSize="12.5"
          fontWeight="700"
        >
          Foydalanuvchi
        </text>
        <text
          x="360"
          y="159"
          textAnchor="middle"
          fill="var(--accent-fg)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          PRIMARY PERSONA
        </text>
        <text
          x="360"
          y="175"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9.5"
        >
          Yosh · Maqsad · Qurilma
        </text>

        {/* Bottom Pain / Gain Bar */}
        <rect
          x="24"
          y="260"
          width="328"
          height="50"
          rx="10"
          fill="var(--danger-soft)"
          stroke="var(--danger-border)"
          strokeWidth="1.25"
        />
        <text x="40" y="279" fill="var(--danger-fg)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
          PAIN · OG‘RIQ NUQTALARI
        </text>
        <text x="40" y="297" fill="var(--text)" fontSize="11" fontWeight="500">
          Filtr topilmasligi · Noaniq qidiruv · Uzun checkout
        </text>

        <rect
          x="368"
          y="260"
          width="328"
          height="50"
          rx="10"
          fill="var(--success-soft)"
          stroke="var(--success-border)"
          strokeWidth="1.25"
        />
        <text x="384" y="279" fill="var(--success-fg)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
          GAIN · MAQSAD VA FOYDA
        </text>
        <text x="384" y="297" fill="var(--text)" fontSize="11" fontWeight="500">
          Tez topish · Aniq narx · Sodda 1–2 qadamli to‘lov
        </text>
      </svg>
    ),
  },

  '2.3': {
    title: 'User Story formulasi va ssenariy zanjiri',
    caption:
      'Qisqa User Story formulasi foydalanuvchi maqsadini belgilaydi, so‘ng u kirishdan yakungacha bo‘lgan 7 qadamli ssenariyga aylantiriladi.',
    render: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 296"
        role="img"
        aria-label="User Story formulasi va yetti qadamli foydalanuvchi ssenariysi zanjiri sxemasi"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        <defs>
          <marker
            id="arrow-2-3"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
          </marker>
          <marker
            id="arrow-2-3-muted"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="4.5"
            markerHeight="4.5"
            orient="auto-start-reverse"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--text-muted)" />
          </marker>
        </defs>

        {/* Top section label */}
        <text
          x="24"
          y="26"
          fill="var(--text-muted)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.08em"
          fontFamily="var(--font-mono)"
        >
          USER STORY FORMULASI
        </text>

        {/* Formula Block 1: KIM */}
        <rect
          x="24"
          y="36"
          width="198"
          height="74"
          rx="10"
          fill="var(--surface)"
          stroke="var(--accent-border)"
          strokeWidth="1.25"
        />
        <rect x="38" y="48" width="90" height="17" rx="5" fill="var(--accent-soft)" />
        <text x="83" y="59.5" textAnchor="middle" fill="var(--accent-fg)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          KIM? (ROL)
        </text>
        <text x="38" y="82" fill="var(--text)" fontSize="11.5" fontWeight="700">
          Men [xaridor] sifatida
        </text>
        <text x="38" y="99" fill="var(--text-muted)" fontSize="10">
          Masalan: mobil foydalanuvchi
        </text>

        {/* Plus badge 1 */}
        <circle cx="236" cy="73" r="9.5" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="236" y="77" textAnchor="middle" fill="var(--text-secondary)" fontSize="13" fontWeight="700">+</text>

        {/* Formula Block 2: NIMA */}
        <rect
          x="250"
          y="36"
          width="212"
          height="74"
          rx="10"
          fill="var(--surface)"
          stroke="var(--warning-border)"
          strokeWidth="1.25"
        />
        <rect x="264" y="48" width="110" height="17" rx="5" fill="var(--warning-soft)" />
        <text x="319" y="59.5" textAnchor="middle" fill="var(--warning-fg)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          NIMA? (HARAKAT)
        </text>
        <text x="264" y="82" fill="var(--text)" fontSize="11.5" fontWeight="700">
          [mahsulot] ni xohlayman
        </text>
        <text x="264" y="99" fill="var(--text-muted)" fontSize="10">
          Masalan: filtr va qidiruv bilan
        </text>

        {/* Plus badge 2 */}
        <circle cx="476" cy="73" r="9.5" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="476" y="77" textAnchor="middle" fill="var(--text-secondary)" fontSize="13" fontWeight="700">+</text>

        {/* Formula Block 3: NEGA */}
        <rect
          x="490"
          y="36"
          width="206"
          height="74"
          rx="10"
          fill="var(--surface)"
          stroke="var(--success-border)"
          strokeWidth="1.25"
        />
        <rect x="504" y="48" width="104" height="17" rx="5" fill="var(--success-soft)" />
        <text x="556" y="59.5" textAnchor="middle" fill="var(--success-fg)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          NEGA? (MAQSAD)
        </text>
        <text x="504" y="82" fill="var(--text)" fontSize="11.5" fontWeight="700">
          chunki [vaqtimni tejayman]
        </text>
        <text x="504" y="99" fill="var(--text-muted)" fontSize="10">
          Masalan: tez va ishonchli xarid
        </text>

        {/* Downward transition arrow */}
        <line
          x1="360"
          y1="114"
          x2="360"
          y2="148"
          stroke="var(--accent)"
          strokeWidth="1.75"
          markerEnd="url(#arrow-2-3)"
        />
        <rect
          x="238"
          y="121"
          width="244"
          height="20"
          rx="10"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeWidth="1"
        />
        <text
          x="360"
          y="134.5"
          textAnchor="middle"
          fill="var(--accent-fg)"
          fontSize="9.5"
          fontWeight="700"
        >
          7 qadamli ssenariy va mezonlarga aylanadi
        </text>

        {/* Bottom label */}
        <text
          x="24"
          y="162"
          fill="var(--text-muted)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.08em"
          fontFamily="var(--font-mono)"
        >
          SSENARIY ZANJIRI (KIRISHDAN YAKUNGACHA)
        </text>

        {/* 7 Scenario Step Nodes (w=84, gap=14 => 7*84 + 6*14 = 672, x=24..696) */}
        {[
          { x: 24, n: '1', title: 'Kirish', sub: 'havoladan', accent: false },
          { x: 122, n: '2', title: 'Qidirish', sub: 'filtr / sort', accent: false },
          { x: 220, n: '3', title: 'Solishtirish', sub: 'narx, sharh', accent: false },
          { x: 318, n: '4', title: 'Tanlash', sub: 'rang, miqdor', accent: false },
          { x: 416, n: '5', title: 'Savat', sub: 'summa, son', accent: false },
          { x: 514, n: '6', title: 'Checkout', sub: 'to‘lov usuli', accent: false },
          { x: 612, n: '7', title: 'Tasdiq', sub: 'tracking', accent: true },
        ].map((step, idx) => (
          <g key={step.n}>
            <rect
              x={step.x}
              y="172"
              width="84"
              height="56"
              rx="8"
              fill={step.accent ? 'var(--success-soft)' : 'var(--surface)'}
              stroke={step.accent ? 'var(--success-border)' : 'var(--border-strong)'}
              strokeWidth="1.25"
            />
            <text
              x={step.x + 42}
              y="190"
              textAnchor="middle"
              fill={step.accent ? 'var(--success-fg)' : 'var(--accent-fg)'}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {step.n}-QADAM
            </text>
            <text
              x={step.x + 42}
              y="206"
              textAnchor="middle"
              fill="var(--text)"
              fontSize="11.5"
              fontWeight="700"
            >
              {step.title}
            </text>
            <text
              x={step.x + 42}
              y="220"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9.5"
            >
              {step.sub}
            </text>

            {idx < 6 && (
              <line
                x1={step.x + 85}
                y1="200"
                x2={step.x + 96}
                y2="200"
                stroke="var(--text-muted)"
                strokeWidth="1.25"
                markerEnd="url(#arrow-2-3-muted)"
              />
            )}
          </g>
        ))}

        {/* Acceptance Criteria Strip */}
        <rect
          x="24"
          y="244"
          width="672"
          height="36"
          rx="8"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <text x="40" y="266" fill="var(--text-muted)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          QABUL MEZONLARI:
        </text>

        <rect x="166" y="252" width="160" height="20" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
        <text x="246" y="265.5" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">
          ✓ Mantiqiy ketma-ketlik
        </text>

        <rect x="340" y="252" width="164" height="20" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
        <text x="422" y="265.5" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">
          ✓ Maqsadga to‘liq moslik
        </text>

        <rect x="518" y="252" width="164" height="20" rx="10" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
        <text x="600" y="265.5" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600">
          ✓ Ortiqcha bosqichlarsiz
        </text>
      </svg>
    ),
  },

  '2.4': {
    title: 'User Journey Map (CJM) gorizontal xaritasi',
    caption:
      '5 bosqichli CJM xaritasi foydalanuvchi harakatlari, hissiyot egri chizig‘i va har bir nuqtadagi og‘riq hamda yaxshilash imkoniyatlarini birlashtiradi.',
    render: () => (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 720 326"
        role="img"
        aria-label="User Journey Map gorizontal xaritasi: 5 bosqich, harakatlar, hissiyot egri chizig‘i va og‘riq hamda imkoniyat qatorlari"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        <defs>
          <linearGradient id="cjm-area-2-4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Top-left corner cell */}
        <rect
          x="24"
          y="18"
          width="98"
          height="36"
          rx="7"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <text
          x="73"
          y="40"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          BOSQICH →
        </text>

        {/* 5 Stage Header Columns (w=108, gap=7, start x=128 => ends 696) */}
        {[
          { x: 128, n: '01', title: 'Anglash' },
          { x: 243, n: '02', title: 'Qidirish' },
          { x: 358, n: '03', title: 'Tanlash' },
          { x: 473, n: '04', title: 'Checkout' },
          { x: 588, n: '05', title: 'Natija' },
        ].map((col) => (
          <g key={col.n}>
            <rect
              x={col.x}
              y="18"
              width="108"
              height="36"
              rx="7"
              fill="var(--surface)"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />
            <text
              x={col.x + 12}
              y="40"
              fill="var(--accent-fg)"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {col.n}
            </text>
            <text
              x={col.x + 31}
              y="40"
              fill="var(--text)"
              fontSize="11.5"
              fontWeight="700"
            >
              {col.title}
            </text>
          </g>
        ))}

        {/* Row 1 Label: Harakatlar */}
        <rect
          x="24"
          y="62"
          width="98"
          height="60"
          rx="8"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <text x="36" y="88" fill="var(--text)" fontSize="11" fontWeight="700">
          Harakatlar
        </text>
        <text x="36" y="103" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
          ACTION
        </text>

        {[
          { x: 128, l1: 'Ehtiyojni sezib', l2: 'saytga kirish' },
          { x: 243, l1: 'Qidiruv, filtr', l2: 'va sort ishlatish' },
          { x: 358, l1: '2–3 mahsulotni', l2: 'solishtirish, savat' },
          { x: 473, l1: 'Manzil va to‘lov', l2: 'turini kiritish' },
          { x: 588, l1: 'Buyurtma raqami', l2: 'va tracking ko‘rish' },
        ].map((cell) => (
          <g key={cell.x}>
            <rect
              x={cell.x}
              y="62"
              width="108"
              height="60"
              rx="8"
              fill="var(--surface)"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <text x={cell.x + 54} y="88" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.2">
              {cell.l1}
            </text>
            <text x={cell.x + 54} y="103" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.2">
              {cell.l2}
            </text>
          </g>
        ))}

        {/* Row 2 Label: Hissiyot egri chizig‘i */}
        <rect
          x="24"
          y="130"
          width="98"
          height="100"
          rx="8"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <text x="36" y="172" fill="var(--text)" fontSize="11" fontWeight="700">
          Hissiyot
        </text>
        <text x="36" y="186" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">
          EMOTION
        </text>
        <text x="36" y="203" fill="var(--success-fg)" fontSize="8.8" fontWeight="600">+ Ijobiy</text>
        <text x="36" y="216" fill="var(--danger-fg)" fontSize="8.8" fontWeight="600">− Salbiy</text>

        {/* Emotion Chart Canvas */}
        <rect
          x="128"
          y="130"
          width="568"
          height="100"
          rx="8"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1"
        />
        {/* Subtle vertical column dividers */}
        {[239.5, 354.5, 469.5, 584.5].map((vx) => (
          <line
            key={vx}
            x1={vx}
            y1="138"
            x2={vx}
            y2="222"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
        ))}
        {/* Horizontal reference lines */}
        <line x1="140" y1="154" x2="684" y2="154" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="140" y1="180" x2="684" y2="180" stroke="var(--border-strong)" strokeWidth="1" strokeOpacity="0.6" />
        <line x1="140" y1="206" x2="684" y2="206" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 4" />

        {/* Subtle fill under smooth cubic curve */}
        <path
          d="M 182 174 C 239.5 174, 239.5 198, 297 198 C 354.5 198, 354.5 166, 412 166 C 469.5 166, 469.5 204, 527 204 C 584.5 204, 584.5 154, 642 154 L 642 224 L 182 224 Z"
          fill="url(#cjm-area-2-4)"
        />

        {/* Smooth cubic Bezier curve */}
        <path
          d="M 182 174 C 239.5 174, 239.5 198, 297 198 C 354.5 198, 354.5 166, 412 166 C 469.5 166, 469.5 204, 527 204 C 584.5 204, 584.5 154, 642 154"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.25"
          strokeLinecap="round"
        />

        {/* Curve nodes + labels */}
        <circle cx="182" cy="174" r="5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.25" />
        <text x="182" y="162" textAnchor="middle" fill="var(--accent-fg)" fontSize="9.5" fontWeight="600">
          Umid
        </text>

        <circle cx="297" cy="198" r="5" fill="var(--surface)" stroke="var(--warning)" strokeWidth="2.25" />
        <text x="297" y="216" textAnchor="middle" fill="var(--warning-fg)" fontSize="9.5" fontWeight="600">
          Ikkilanish
        </text>

        <circle cx="412" cy="166" r="5" fill="var(--surface)" stroke="var(--success)" strokeWidth="2.25" />
        <text x="412" y="153" textAnchor="middle" fill="var(--success-fg)" fontSize="9.5" fontWeight="600">
          Qulaylik
        </text>

        <circle cx="527" cy="204" r="5" fill="var(--surface)" stroke="var(--danger)" strokeWidth="2.25" />
        <text x="527" y="221" textAnchor="middle" fill="var(--danger-fg)" fontSize="9.5" fontWeight="600">
          Qiyinchilik
        </text>

        <circle cx="642" cy="154" r="5" fill="var(--surface)" stroke="var(--success)" strokeWidth="2.25" />
        <text x="642" y="143" textAnchor="middle" fill="var(--success-fg)" fontSize="9.5" fontWeight="600">
          Mamnunlik
        </text>

        {/* Row 3 Label: Og‘riq / Imkoniyat */}
        <rect
          x="24"
          y="238"
          width="98"
          height="70"
          rx="8"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <text x="36" y="264" fill="var(--text)" fontSize="10.5" fontWeight="700">
          Og‘riq /
        </text>
        <text x="36" y="278" fill="var(--text)" fontSize="10.5" fontWeight="700">
          Imkoniyat
        </text>
        <text x="36" y="294" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono)">
          PAIN / FIX
        </text>

        {[
          { x: 128, pain: '− Sekin ochilish', fix: '+ Tez kirish' },
          { x: 243, pain: '− Filtr noaniq', fix: '+ Aniq filtr/sort' },
          { x: 358, pain: '− Sharh kamligi', fix: '+ Solishtirish' },
          { x: 473, pain: '− Uzun checkout', fix: '+ Sodda forma' },
          { x: 588, pain: '− Status yo‘q', fix: '+ Tracking / SMS' },
        ].map((cell) => (
          <g key={cell.x}>
            <rect
              x={cell.x}
              y="238"
              width="108"
              height="70"
              rx="8"
              fill="var(--surface-subtle)"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <rect x={cell.x + 7} y="247" width="94" height="22" rx="5" fill="var(--danger-soft)" />
            <text
              x={cell.x + 54}
              y="261.5"
              textAnchor="middle"
              fill="var(--danger-fg)"
              fontSize="9.5"
              fontWeight="600"
            >
              {cell.pain}
            </text>
            <rect x={cell.x + 7} y="275" width="94" height="22" rx="5" fill="var(--success-soft)" />
            <text
              x={cell.x + 54}
              y="289.5"
              textAnchor="middle"
              fill="var(--success-fg)"
              fontSize="9.5"
              fontWeight="600"
            >
              {cell.fix}
            </text>
          </g>
        ))}
      </svg>
    ),
  },
};
