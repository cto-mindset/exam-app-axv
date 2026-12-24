import type { DiagramSpec } from './TopicDiagram';

export const BOB34_DIAGRAMS: Record<string, DiagramSpec> = {
  '3.1': {
    title: '60–30–10 rang qoidasi, rollar va WCAG kontrast',
    caption:
      'Interfeysda ranglarni 60–30–10 proporsiyasida taqsimlash vizual muvozanatni saqlaydi. Oltita rang roli aniq vazifaga biriktiriladi, matn va fon kontrasti esa o‘qilish qulayligi uchun kamida 4.5:1 (WCAG AA) bo‘lishi kerak.',
    render: () => (
      <svg
        viewBox="0 0 720 296"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="60–30–10 rang taqsimoti paneli, 6 ta interfeys rang roli chiplari va WCAG AA kontrast namunasi"
      >
        <defs>
          <clipPath id="clip-3-1-bar">
            <rect x="24" y="34" width="672" height="44" rx="8" />
          </clipPath>
        </defs>

        {/* Section 1: 60-30-10 Proportion Bar */}
        <text
          x="24"
          y="24"
          fill="var(--text-muted)"
          fontFamily="var(--font-mono)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          60–30–10 RANG TAQSIMOTI
        </text>

        <g clipPath="url(#clip-3-1-bar)">
          {/* 60% Primary surface */}
          <rect x="24" y="34" width="403" height="44" fill="var(--surface-subtle)" />
          {/* 30% Secondary */}
          <rect x="427" y="34" width="202" height="44" fill="var(--accent-soft)" />
          {/* 10% Accent */}
          <rect x="629" y="34" width="67" height="44" fill="var(--accent)" />
          {/* Dividers */}
          <line x1="427" y1="34" x2="427" y2="78" stroke="var(--border-strong)" strokeWidth="1" />
          <line x1="629" y1="34" x2="629" y2="78" stroke="var(--accent-border)" strokeWidth="1" />
        </g>
        <rect
          x="24"
          y="34"
          width="672"
          height="44"
          rx="8"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />

        {/* Bar Labels */}
        <text
          x="225"
          y="53"
          textAnchor="middle"
          fill="var(--text)"
          fontFamily="var(--font-sans)"
          fontSize="12.5"
          fontWeight="600"
        >
          60% · Asosiy fon
        </text>
        <text
          x="225"
          y="69"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontFamily="var(--font-sans)"
          fontSize="10"
        >
          Sahifa foni va sokin bo‘shliqlar
        </text>

        <text
          x="528"
          y="53"
          textAnchor="middle"
          fill="var(--accent-fg)"
          fontFamily="var(--font-sans)"
          fontSize="12"
          fontWeight="600"
        >
          30% · Ikkilamchi
        </text>
        <text
          x="528"
          y="69"
          textAnchor="middle"
          fill="var(--accent-fg)"
          fontFamily="var(--font-sans)"
          fontSize="10"
          opacity="0.85"
        >
          Kartalar va navigatsiya
        </text>

        <text
          x="662.5"
          y="53"
          textAnchor="middle"
          fill="var(--accent-on)"
          fontFamily="var(--font-mono)"
          fontSize="11.5"
          fontWeight="700"
        >
          10%
        </text>
        <text
          x="662.5"
          y="68"
          textAnchor="middle"
          fill="var(--accent-on)"
          fontFamily="var(--font-sans)"
          fontSize="9.5"
          opacity="0.92"
        >
          Aksent
        </text>

        <text
          x="24"
          y="95"
          fill="var(--text-secondary)"
          fontFamily="var(--font-sans)"
          fontSize="10"
        >
          Muvozanat qoidasi: aksent rang faqat muhim tugma (CTA), chegirma va diqqat talab qiluvchi elementlarda ishlatiladi.
        </text>

        {/* Section 2: 6 Role Chips */}
        <text
          x="24"
          y="120"
          fill="var(--text-muted)"
          fontFamily="var(--font-mono)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          INTERFEYSDAGI 6 TA RANG ROLI
        </text>

        {/* Row 1 */}
        {/* Primary */}
        <g transform="translate(24, 130)">
          <rect width="214" height="32" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.25" />
          <rect x="9" y="8" width="16" height="16" rx="4" fill="var(--accent)" />
          <text x="33" y="20" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Primary
          </text>
          <text x="204" y="20" textAnchor="end" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
            Asosiy tugma · nav
          </text>
        </g>

        {/* Secondary */}
        <g transform="translate(253, 130)">
          <rect width="214" height="32" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.25" />
          <rect x="9" y="8" width="16" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.25" />
          <text x="33" y="20" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Secondary
          </text>
          <text x="204" y="20" textAnchor="end" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
            Yordamchi · hover
          </text>
        </g>

        {/* Neutral */}
        <g transform="translate(482, 130)">
          <rect width="214" height="32" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.25" />
          <rect x="9" y="8" width="16" height="16" rx="4" fill="var(--text-muted)" />
          <text x="33" y="20" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Neutral
          </text>
          <text x="204" y="20" textAnchor="end" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
            Matn · chegara · fon
          </text>
        </g>

        {/* Row 2 */}
        {/* Success */}
        <g transform="translate(24, 170)">
          <rect width="214" height="32" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.25" />
          <rect x="9" y="8" width="16" height="16" rx="4" fill="var(--success)" />
          <text x="33" y="20" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Success
          </text>
          <text x="204" y="20" textAnchor="end" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
            Muvaffaqiyat holati
          </text>
        </g>

        {/* Warning */}
        <g transform="translate(253, 170)">
          <rect width="214" height="32" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.25" />
          <rect x="9" y="8" width="16" height="16" rx="4" fill="var(--warning)" />
          <text x="33" y="20" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Warning
          </text>
          <text x="204" y="20" textAnchor="end" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
            Ogohlantirish xabari
          </text>
        </g>

        {/* Danger */}
        <g transform="translate(482, 170)">
          <rect width="214" height="32" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.25" />
          <rect x="9" y="8" width="16" height="16" rx="4" fill="var(--danger)" />
          <text x="33" y="20" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Danger
          </text>
          <text x="204" y="20" textAnchor="end" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
            Xatolik · chegirma
          </text>
        </g>

        {/* Section 3: WCAG AA Contrast Comparison */}
        <text
          x="24"
          y="224"
          fill="var(--text-muted)"
          fontFamily="var(--font-mono)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          WCAG AA MATN KONTRASTI (KAMIDA 4.5:1)
        </text>

        {/* Pass Card */}
        <g transform="translate(24, 234)">
          <rect width="328" height="50" rx="8" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.25" />
          {/* Intentional WCAG high-contrast sample swatch */}
          <rect x="10" y="9" width="96" height="32" rx="6" fill="#FFFFFF" stroke="var(--border)" strokeWidth="1" />
          <text x="58" y="29" textAnchor="middle" fill="#10355B" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
            Aa Matn
          </text>
          <text x="118" y="23" fill="var(--success-fg)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
            12.5:1 · AA ✓
          </text>
          <text x="118" y="38" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10">
            Aniq o‘qiladi (≥ 4.5:1 talabiga mos)
          </text>
        </g>

        {/* Fail Card */}
        <g transform="translate(368, 234)">
          <rect width="328" height="50" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.25" />
          {/* Intentional WCAG low-contrast sample swatch */}
          <rect x="10" y="9" width="96" height="32" rx="6" fill="#ECECEC" stroke="var(--border)" strokeWidth="1" />
          <text x="58" y="29" textAnchor="middle" fill="#B8B8B8" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
            Aa Matn
          </text>
          <text x="118" y="23" fill="var(--danger-fg)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
            1.7:1 · Past ✗
          </text>
          <text x="118" y="38" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10">
            Xira ko‘rinadi (&lt; 4.5:1, qiyin o‘qiladi)
          </text>
        </g>
      </svg>
    ),
  },

  '3.2': {
    title: 'Mobil va Desktop grid tizimlari hamda 8px o‘lchov to‘ri',
    caption:
      'Mobil ekranlarda odatda 3 ustunli (yoki 4 ustunli), desktopda esa 12 ustunli grid qo‘llaniladi. Gutter faqat ustunlarni ajratadi — unga element joylashtirilmaydi; 8px shkala esa barcha oraliqlarni bir xil proporsiyada saqlaydi.',
    render: () => {
      const desktopCols = Array.from({ length: 12 }, (_, i) => 257 + i * 35);
      const mobileCols = [56, 98, 140];
      return (
        <svg
          viewBox="0 0 720 310"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Chapda mobil 3 ustunli grid, o‘ngda desktop 12 ustunli grid va pastda 8px, 16px, 24px, 32px oraliq shkalasi"
        >
          {/* Mobile Panel */}
          <text
            x="24"
            y="24"
            fill="var(--text-muted)"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            MOBIL · 3–4 USTUN
          </text>

          {/* Phone Frame */}
          <rect
            x="44"
            y="36"
            width="140"
            height="168"
            rx="14"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
          <rect x="96" y="42" width="36" height="4" rx="2" fill="var(--border-strong)" />

          {/* Margin shading hints */}
          <rect x="45" y="54" width="11" height="140" fill="var(--surface-subtle)" opacity="0.9" />
          <rect x="172" y="54" width="11" height="140" fill="var(--surface-subtle)" opacity="0.9" />

          {/* 3 Mobile Columns */}
          {mobileCols.map((cx, i) => (
            <g key={cx}>
              <rect
                x={cx}
                y="54"
                width="32"
                height="140"
                fill="var(--accent-soft)"
                stroke="var(--accent-border)"
                strokeWidth="0.75"
              />
              <text
                x={cx + 16}
                y="65"
                textAnchor="middle"
                fill="var(--accent-fg)"
                fontFamily="var(--font-mono)"
                fontSize="8.5"
                fontWeight="600"
              >
                {i + 1}
              </text>
            </g>
          ))}

          {/* Mobile Content Blocks aligned to columns */}
          <rect x="56" y="72" width="116" height="22" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1" />
          <rect x="64" y="80" width="52" height="6" rx="2" fill="var(--accent-border)" />

          <rect x="56" y="102" width="32" height="36" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="98" y="102" width="32" height="36" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="140" y="102" width="32" height="36" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />

          <rect x="56" y="146" width="74" height="38" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="140" y="146" width="32" height="38" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />

          {/* Margin & Gutter Callouts */}
          <line x1="44" y1="208" x2="56" y2="208" stroke="var(--text-muted)" strokeWidth="1.25" />
          <line x1="44" y1="205" x2="44" y2="211" stroke="var(--text-muted)" strokeWidth="1.25" />
          <line x1="56" y1="205" x2="56" y2="211" stroke="var(--text-muted)" strokeWidth="1.25" />
          <text x="50" y="222" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9">
            Margin
          </text>

          <line x1="88" y1="208" x2="98" y2="208" stroke="var(--accent)" strokeWidth="1.25" />
          <line x1="88" y1="205" x2="88" y2="211" stroke="var(--accent)" strokeWidth="1.25" />
          <line x1="98" y1="205" x2="98" y2="211" stroke="var(--accent)" strokeWidth="1.25" />
          <text x="95" y="222" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="9">
            Gutter
          </text>

          <text x="156" y="222" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
            3 ustun
          </text>

          {/* Desktop Panel */}
          <text
            x="228"
            y="24"
            fill="var(--text-muted)"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            DESKTOP · 12 USTUN (RESPONSIV)
          </text>

          {/* Browser Frame */}
          <rect
            x="228"
            y="36"
            width="468"
            height="168"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
          <line x1="228" y1="54" x2="696" y2="54" stroke="var(--border)" strokeWidth="1" />
          <circle cx="240" cy="45" r="2.5" fill="var(--border-strong)" />
          <circle cx="249" cy="45" r="2.5" fill="var(--border-strong)" />
          <circle cx="258" cy="45" r="2.5" fill="var(--border-strong)" />
          <rect x="382" y="40" width="160" height="10" rx="4" fill="var(--surface-subtle)" />

          {/* Margins */}
          <rect x="229" y="55" width="28" height="148" fill="var(--surface-subtle)" opacity="0.7" />
          <rect x="667" y="55" width="28" height="148" fill="var(--surface-subtle)" opacity="0.7" />

          {/* 12 Desktop Columns */}
          {desktopCols.map((cx, i) => (
            <g key={cx}>
              <rect
                x={cx}
                y="55"
                width="25"
                height="148"
                fill="var(--accent-soft)"
                stroke="var(--accent-border)"
                strokeWidth="0.6"
              />
              <text
                x={cx + 12.5}
                y="66"
                textAnchor="middle"
                fill="var(--accent-fg)"
                fontFamily="var(--font-mono)"
                fontSize="7.5"
                fontWeight="600"
              >
                {i + 1}
              </text>
            </g>
          ))}

          {/* Desktop Blocks snapped cleanly to 12 cols */}
          <rect x="257" y="73" width="410" height="18" rx="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1" />
          <rect x="267" y="79" width="54" height="6" rx="2" fill="var(--accent)" opacity="0.75" />
          <rect x="615" y="78" width="42" height="8" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.75" />

          {/* Hero 7 + 5 cols */}
          <rect x="257" y="99" width="235" height="44" rx="5" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="269" y="111" width="120" height="7" rx="2" fill="var(--text-muted)" opacity="0.45" />
          <rect x="269" y="123" width="168" height="5" rx="2" fill="var(--border-strong)" />
          <rect x="502" y="99" width="165" height="44" rx="5" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <line x1="510" y1="107" x2="659" y2="135" stroke="var(--border)" strokeWidth="1" />
          <line x1="659" y1="107" x2="510" y2="135" stroke="var(--border)" strokeWidth="1" />

          {/* 3 Cards (4+4+4 cols) */}
          <rect x="257" y="152" width="130" height="38" rx="5" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="397" y="152" width="130" height="38" rx="5" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <rect x="537" y="152" width="130" height="38" rx="5" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />

          {/* Desktop legend line */}
          <rect x="230" y="213" width="10" height="10" rx="2" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.75" />
          <text x="245" y="222" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9.5">
            Ustun
          </text>
          <rect x="308" y="213" width="10" height="10" rx="2" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="0.75" />
          <text x="323" y="222" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9.5">
            Gutter (bo‘shliq — element qo‘yilmaydi)
          </text>
          <rect x="556" y="213" width="10" height="10" rx="2" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <text x="571" y="222" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9.5">
            Margin (chegara)
          </text>

          {/* Bottom 8px Spacing Scale */}
          <rect
            x="24"
            y="238"
            width="672"
            height="60"
            rx="8"
            fill="var(--surface-subtle)"
            stroke="var(--border)"
            strokeWidth="1.25"
          />
          <text
            x="42"
            y="262"
            fill="var(--text)"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            8PX ORALIQ SHKALASI
          </text>
          <text x="42" y="280" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="10">
            Retina aniqlik · Tailwind / CSS Grid
          </text>

          <line x1="234" y1="250" x2="234" y2="286" stroke="var(--border)" strokeWidth="1" />

          {/* 8px */}
          <g transform="translate(262, 248)">
            <rect x="0" y="4" width="16" height="14" rx="3" fill="var(--accent)" />
            <text x="8" y="31" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
              8px
            </text>
            <text x="8" y="43" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="8.5">
              1×
            </text>
          </g>

          {/* 16px */}
          <g transform="translate(338, 248)">
            <rect x="0" y="4" width="32" height="14" rx="3" fill="var(--accent)" opacity="0.88" />
            <text x="16" y="31" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
              16px
            </text>
            <text x="16" y="43" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="8.5">
              2×
            </text>
          </g>

          {/* 24px */}
          <g transform="translate(432, 248)">
            <rect x="0" y="4" width="48" height="14" rx="3" fill="var(--accent)" opacity="0.74" />
            <text x="24" y="31" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
              24px
            </text>
            <text x="24" y="43" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="8.5">
              3×
            </text>
          </g>

          {/* 32px */}
          <g transform="translate(542, 248)">
            <rect x="0" y="4" width="64" height="14" rx="3" fill="var(--accent)" opacity="0.58" />
            <text x="32" y="31" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
              32px
            </text>
            <text x="32" y="43" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="8.5">
              4×
            </text>
          </g>

          {/* Subtle dot separator label on right */}
          <text x="646" y="263" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
            n × 8px
          </text>
          <text x="646" y="278" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9">
            bir xil ritm
          </text>
        </svg>
      );
    },
  },

  '3.3': {
    title: 'Ro‘yxatdan o‘tish, OTP tasdiqlash va muvaffaqiyat oqimi',
    caption:
      'Telefon raqam kiritish oynasida asosiy tugma bilan birga avtorizatsiya havolasi beriladi. OTP oynasi 6 ta alohida raqam maydoni, Telegram Bot tugmasi va qayta yuborish taymerini o‘z ichiga oladi.',
    render: () => {
      const otpDigits = ['4', '8', '2', '7', '', ''];
      return (
        <svg
          viewBox="0 0 720 318"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Uchta mobil ekran ketma-ketligi: telefon raqam kiritish va tugma, 6 xonali OTP kod kiritish oynasi, muvaffaqiyat holati"
        >
          <defs>
            <marker
              id="arrow-3-3"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Screen 1: Sign up */}
          <g transform="translate(36, 22)">
            <rect width="170" height="260" rx="18" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="65" y="10" width="40" height="4" rx="2" fill="var(--border-strong)" />

            {/* Step pill */}
            <rect x="14" y="26" width="52" height="16" rx="8" fill="var(--accent-soft)" />
            <text x="40" y="37" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
              1-EKRAN
            </text>

            <text x="14" y="64" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="700">
              Ro‘yxatdan o‘tish
            </text>
            <text x="14" y="79" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
              Telefon raqamingizni kiriting
            </text>

            {/* Input */}
            <text x="14" y="104" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9" fontWeight="600">
              Telefon raqam
            </text>
            <rect x="14" y="110" width="142" height="30" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
            <text x="23" y="129" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="10">
              +998 90 123 45 67
            </text>

            {/* Notice pill */}
            <rect x="14" y="149" width="142" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.75" />
            <circle cx="24" cy="162" r="3" fill="var(--accent)" />
            <text x="32" y="165" fill="var(--accent-fg)" fontFamily="var(--font-sans)" fontSize="8.5">
              Kod Telegram botga keladi
            </text>

            {/* Primary Button */}
            <rect x="14" y="190" width="142" height="30" rx="7" fill="var(--accent)" />
            <text x="85" y="209" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
              Ro‘yxatdan o‘tish
            </text>

            {/* Secondary Link */}
            <text x="85" y="238" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-sans)" fontSize="9.5" fontWeight="500">
              Avtorizatsiyadan o‘tish →
            </text>
          </g>

          {/* Arrow 1 -> 2 */}
          <rect x="217" y="130" width="46" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <text x="240" y="141" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
            OTP kod
          </text>
          <line x1="212" y1="154" x2="266" y2="154" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arrow-3-3)" />

          {/* Screen 2: OTP */}
          <g transform="translate(275, 22)">
            <rect width="170" height="260" rx="18" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="65" y="10" width="40" height="4" rx="2" fill="var(--border-strong)" />

            <rect x="14" y="26" width="52" height="16" rx="8" fill="var(--accent-soft)" />
            <text x="40" y="37" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
              2-EKRAN
            </text>

            <text x="14" y="64" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="13" fontWeight="700">
              Tasdiqlash kodi
            </text>
            <text x="14" y="79" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
              Telegram botdagi 6 xonali kod
            </text>

            {/* 6 OTP boxes */}
            {otpDigits.map((digit, i) => {
              const bx = 14 + i * 24;
              const isFocus = i === 4;
              return (
                <g key={i}>
                  <rect
                    x={bx}
                    y="102"
                    width="20"
                    height="28"
                    rx="5"
                    fill={isFocus ? 'var(--accent-soft)' : 'var(--surface)'}
                    stroke={isFocus ? 'var(--accent)' : digit ? 'var(--border-strong)' : 'var(--border)'}
                    strokeWidth={isFocus ? 1.5 : 1.25}
                  />
                  {digit && (
                    <text
                      x={bx + 10}
                      y="120"
                      textAnchor="middle"
                      fill="var(--text)"
                      fontFamily="var(--font-mono)"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {digit}
                    </text>
                  )}
                  {isFocus && (
                    <line x1={bx + 10} y1="109" x2={bx + 10} y2="123" stroke="var(--accent)" strokeWidth="1.5" />
                  )}
                </g>
              );
            })}

            {/* Telegram Bot Button */}
            <rect x="14" y="144" width="142" height="26" rx="6" fill="var(--surface-subtle)" stroke="var(--accent-border)" strokeWidth="1" />
            <text x="85" y="161" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-sans)" fontSize="9.5" fontWeight="600">
              ↗ Telegram Bot
            </text>

            {/* Resend timer */}
            <text x="85" y="183" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="8.8">
              Qayta yuborish: 00:45
            </text>

            {/* Confirm Button */}
            <rect x="14" y="196" width="142" height="30" rx="7" fill="var(--accent)" />
            <text x="85" y="215" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
              Tasdiqlash
            </text>

            <text x="85" y="241" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9">
              ← Raqamni o‘zgartirish
            </text>
          </g>

          {/* Arrow 2 -> 3 */}
          <rect x="456" y="130" width="46" height="16" rx="4" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="0.75" />
          <text x="479" y="141" textAnchor="middle" fill="var(--success-fg)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
            To‘g‘ri
          </text>
          <line x1="451" y1="154" x2="505" y2="154" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arrow-3-3)" />

          {/* Screen 3: Success */}
          <g transform="translate(514, 22)">
            <rect width="170" height="260" rx="18" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="65" y="10" width="40" height="4" rx="2" fill="var(--border-strong)" />

            <rect x="14" y="26" width="52" height="16" rx="8" fill="var(--success-soft)" />
            <text x="40" y="37" textAnchor="middle" fill="var(--success-fg)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
              3-EKRAN
            </text>

            {/* Success Icon */}
            <circle cx="85" cy="96" r="26" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.5" />
            <path
              d="M 73 96 L 81 104 L 98 87"
              fill="none"
              stroke="var(--success)"
              strokeWidth="2.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <text x="85" y="144" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="13.5" fontWeight="700">
              Tasdiqlandi!
            </text>
            <text x="85" y="160" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
              Profil muvaffaqiyatli yaratildi
            </text>

            {/* Profile badge */}
            <rect x="14" y="172" width="142" height="22" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
            <text x="85" y="186" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9">
              Ism va familiya saqlandi
            </text>

            {/* Enter CTA */}
            <rect x="14" y="206" width="142" height="30" rx="7" fill="var(--accent)" />
            <text x="85" y="225" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
              Ilovaga kirish
            </text>
          </g>

          {/* Bottom step labels */}
          <text x="121" y="302" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="500">
            Telefon va asosiy tugma
          </text>
          <text x="360" y="302" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="500">
            6 xonali OTP kiritish
          </text>
          <text x="599" y="302" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="500">
            Yakuniy tasdiqlash
          </text>
        </svg>
      );
    },
  },

  '3.4': {
    title: 'UI Kit: kirituvchi maydon holatlari va tugmalar',
    caption:
      'UI kit (Style Guide) loyiha bo‘ylab bir xillikni ta’minlaydi: har bir input holatining chegara, matn va fon ranglari hamda tugma variantlari yagona ranglar palitrasiga asoslanadi.',
    render: () => (
      <svg
        viewBox="0 0 720 304"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="UI kit komponentlari: Default, Placeholder, Focus, Error input holatlari va Primary, Secondary, Disabled tugma variantlari"
      >
        {/* Top section label */}
        <text
          x="24"
          y="22"
          fill="var(--text-muted)"
          fontFamily="var(--font-mono)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          KIRITUVCHI MAYDON (INPUT) — 4 TA ASOSIY HOLAT
        </text>

        {/* Card 1: Default */}
        <g transform="translate(24, 32)">
          <rect width="328" height="78" rx="8" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.25" />
          <text x="14" y="21" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Elektron pochta
          </text>
          <rect x="242" y="10" width="72" height="16" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="0.75" />
          <text x="278" y="21" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
            DEFAULT
          </text>
          <rect x="14" y="30" width="300" height="34" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <text x="14" y="73" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="8.5">
            O‘zaro ta’sirdan oldingi dastlabki holat
          </text>
        </g>

        {/* Card 2: Placeholder */}
        <g transform="translate(368, 32)">
          <rect width="328" height="78" rx="8" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.25" />
          <text x="14" y="21" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Elektron pochta
          </text>
          <rect x="224" y="10" width="90" height="16" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="0.75" />
          <text x="269" y="21" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
            PLACEHOLDER
          </text>
          <rect x="14" y="30" width="300" height="34" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <text x="26" y="51" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="11">
            ism@misol.uz
          </text>
          <text x="14" y="73" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="8.5">
            Kiritiladigan ma’lumotga yordamchi ishora
          </text>
        </g>

        {/* Card 3: Focus */}
        <g transform="translate(24, 122)">
          <rect width="328" height="82" rx="8" fill="var(--surface-subtle)" stroke="var(--accent-border)" strokeWidth="1.25" />
          <text x="14" y="21" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Elektron pochta
          </text>
          <rect x="252" y="10" width="62" height="16" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.75" />
          <text x="283" y="21" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
            FOCUS
          </text>
          {/* Focus ring */}
          <rect x="12" y="28" width="304" height="38" rx="8" fill="none" stroke="var(--accent-soft)" strokeWidth="4" />
          <rect x="14" y="30" width="300" height="34" rx="6" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="26" y="51" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="10.5">
            ali.karimov@
          </text>
          <line x1="106" y1="39" x2="106" y2="55" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="14" y="76" fill="var(--accent-fg)" fontFamily="var(--font-sans)" fontSize="8.5" fontWeight="500">
            Faol maydon — aksent chegara bilan ajratiladi
          </text>
        </g>

        {/* Card 4: Error */}
        <g transform="translate(368, 122)">
          <rect width="328" height="82" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.25" />
          <text x="14" y="21" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Elektron pochta
          </text>
          <rect x="252" y="10" width="62" height="16" rx="4" fill="var(--surface)" stroke="var(--danger-border)" strokeWidth="0.75" />
          <text x="283" y="21" textAnchor="middle" fill="var(--danger-fg)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600">
            ERROR
          </text>
          <rect x="14" y="30" width="300" height="34" rx="6" fill="var(--surface)" stroke="var(--danger)" strokeWidth="1.5" />
          <text x="26" y="51" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11">
            ali.karimov
          </text>
          {/* Alert icon */}
          <circle cx="298" cy="47" r="7.5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.25" />
          <line x1="298" y1="43" x2="298" y2="48" stroke="var(--danger)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="298" cy="51.2" r="0.9" fill="var(--danger)" />
          <text x="14" y="76" fill="var(--danger-fg)" fontFamily="var(--font-sans)" fontSize="8.8" fontWeight="600">
            Email formati noto‘g‘ri kiritilgan
          </text>
        </g>

        {/* Bottom section: Button Variants */}
        <text
          x="24"
          y="224"
          fill="var(--text-muted)"
          fontFamily="var(--font-mono)"
          fontSize="10"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          TUGMA VARIANTLARI (UI KIT)
        </text>
        <rect
          x="24"
          y="233"
          width="672"
          height="62"
          rx="8"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />

        {/* Primary */}
        <rect x="44" y="244" width="184" height="30" rx="7" fill="var(--accent)" />
        <text x="136" y="263" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
          Saqlash
        </text>
        <text x="136" y="287" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="8.8">
          PRIMARY · Asosiy harakat
        </text>

        {/* Secondary */}
        <rect x="268" y="244" width="184" height="30" rx="7" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
        <text x="360" y="263" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
          Bekor qilish
        </text>
        <text x="360" y="287" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="8.8">
          SECONDARY · Yordamchi
        </text>

        {/* Disabled */}
        <rect
          x="492"
          y="244"
          width="184"
          height="30"
          rx="7"
          fill="var(--surface-hover)"
          stroke="var(--border)"
          strokeWidth="1.25"
          strokeDasharray="3 2"
        />
        <text x="584" y="263" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="500">
          Yuborish
        </text>
        <text x="584" y="287" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="8.8">
          DISABLED · Faol emas
        </text>
      </svg>
    ),
  },

  '4.1': {
    title: 'Prototip aniqlik darajalari: Lo-Fi → Mid-Fi → High-Fi',
    caption:
      'Loyihalash past aniqlikdagi (Lo-Fi) Wireframe sxemasidan boshlanadi, o‘rta aniqlikdagi (Mid-Fi) bosqichda tuzilma va tugmalar tekshiriladi, yuqori aniqlikdagi (High-Fi) prototipda esa rang, tipografiya va real kontent qo‘shiladi.',
    render: () => (
      <svg
        viewBox="0 0 720 314"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Lo-Fi Wireframe, Mid-Fi Wireframe va High-Fi prototip bosqichma-bosqich taqqoslash sxemasi"
      >
        <defs>
          <marker
            id="arrow-4-1"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Top badges */}
        <rect x="24" y="14" width="190" height="22" rx="6" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="119" y="28" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
          1 · LO-FI WIREFRAME
        </text>

        <rect x="265" y="14" width="190" height="22" rx="6" fill="var(--surface-subtle)" stroke="var(--accent-border)" strokeWidth="1" />
        <text x="360" y="28" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
          2 · MID-FI WIREFRAME
        </text>

        <rect x="506" y="14" width="190" height="22" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.25" />
        <text x="601" y="28" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          3 · HIGH-FI PROTOTIP
        </text>

        {/* Card 1: Lo-Fi */}
        <g transform="translate(24, 46)">
          <rect
            width="190"
            height="214"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
          {/* Rough header */}
          <rect x="14" y="14" width="44" height="10" rx="2" fill="var(--surface-hover)" />
          <circle cx="168" cy="19" r="6" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" />
          <line x1="14" y1="32" x2="176" y2="32" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 2" />

          {/* Image placeholder with X */}
          <rect x="14" y="42" width="162" height="78" rx="4" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <line x1="14" y1="42" x2="176" y2="120" stroke="var(--border-strong)" strokeWidth="1.25" />
          <line x1="176" y1="42" x2="14" y2="120" stroke="var(--border-strong)" strokeWidth="1.25" />

          {/* Placeholder gray bars */}
          <rect x="14" y="132" width="118" height="9" rx="3" fill="var(--border-strong)" opacity="0.65" />
          <rect x="14" y="147" width="154" height="6" rx="2" fill="var(--surface-hover)" />
          <rect x="14" y="158" width="132" height="6" rx="2" fill="var(--surface-hover)" />

          {/* Outlined button */}
          <rect x="14" y="176" width="162" height="24" rx="4" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" />
          <rect x="68" y="185" width="54" height="6" rx="2" fill="var(--border-strong)" opacity="0.65" />
        </g>

        {/* Arrow 1 -> 2 */}
        <line x1="220" y1="153" x2="257" y2="153" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arrow-4-1)" />

        {/* Card 2: Mid-Fi */}
        <g transform="translate(265, 46)">
          <rect width="190" height="214" rx="10" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          {/* Header with search */}
          <text x="14" y="22" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            DO‘KON
          </text>
          <rect x="62" y="11" width="84" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
          <rect x="154" y="11" width="22" height="16" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
          <line x1="14" y1="34" x2="176" y2="34" stroke="var(--border)" strokeWidth="1" />

          {/* Structured image block */}
          <rect x="14" y="44" width="162" height="76" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />
          <rect x="75" y="66" width="40" height="32" rx="4" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" />
          <circle cx="86" cy="76" r="3" fill="var(--border-strong)" />
          <path d="M 79 94 L 91 82 L 99 90 L 105 84 L 111 94" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" strokeLinejoin="round" />

          {/* Structured text labels */}
          <text x="14" y="138" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
            Mahsulot nomi
          </text>
          <text x="14" y="152" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
            Kategoriya · Qisqa tavsif
          </text>
          <text x="14" y="167" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
            000 000 so‘m
          </text>

          {/* Dual structural buttons */}
          <rect x="14" y="178" width="76" height="24" rx="5" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="52" y="193" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9.5" fontWeight="500">
            Batafsil
          </text>
          <rect x="98" y="178" width="78" height="24" rx="5" fill="var(--surface-hover)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="137" y="193" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="9.5" fontWeight="600">
            Savatga
          </text>
        </g>

        {/* Arrow 2 -> 3 */}
        <line x1="461" y1="153" x2="498" y2="153" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arrow-4-1)" />

        {/* Card 3: High-Fi */}
        <g transform="translate(506, 46)">
          <rect width="190" height="214" rx="10" fill="var(--surface)" stroke="var(--accent-border)" strokeWidth="1.5" />
          {/* Polished header */}
          <circle cx="20" cy="19" r="5" fill="var(--accent)" />
          <text x="30" y="23" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="700">
            Do‘kon
          </text>
          <rect x="78" y="11" width="66" height="16" rx="8" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="150" y="11" width="26" height="16" rx="8" fill="var(--accent-soft)" />
          <text x="163" y="22" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700">
            2
          </text>
          <line x1="14" y1="34" x2="176" y2="34" stroke="var(--border)" strokeWidth="1" />

          {/* Rich product showcase */}
          <rect x="14" y="44" width="162" height="76" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.75" />
          {/* Stylized headphones icon */}
          <path
            d="M 79 88 C 79 68, 111 68, 111 88"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <rect x="74" y="83" width="9" height="17" rx="4" fill="var(--accent)" />
          <rect x="107" y="83" width="9" height="17" rx="4" fill="var(--accent)" />
          {/* Discount pill */}
          <rect x="22" y="52" width="38" height="15" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="0.9" />
          <text x="41" y="62.5" textAnchor="middle" fill="var(--danger-fg)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700">
            -20%
          </text>

          {/* Real typography */}
          <text x="14" y="138" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
            Simsiz quloqchin
          </text>
          <text x="14" y="152" fill="var(--success-fg)" fontFamily="var(--font-sans)" fontSize="9" fontWeight="600">
            ● Mavjud · 4.9 ★
          </text>
          <text x="14" y="168" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
            490 000 so‘m
          </text>

          {/* Primary Accent Button */}
          <rect x="14" y="178" width="162" height="24" rx="6" fill="var(--accent)" />
          <text x="95" y="193.5" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="10" fontWeight="600">
            Savatga qo‘shish
          </text>
        </g>

        {/* Bottom captions */}
        <text x="119" y="280" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
          Rang va shrift yo‘q
        </text>
        <text x="119" y="295" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
          Qog‘ozda bloklar joylashuvi
        </text>

        <text x="360" y="280" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
          Tuzilma va mantiq
        </text>
        <text x="360" y="295" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
          Tugma, input, karta tartibi
        </text>

        <text x="601" y="280" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
          Real dizayn va holat
        </text>
        <text x="601" y="295" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
          Rang, ikonka, tipografiya
        </text>
      </svg>
    ),
  },

  '4.2': {
    title: 'UX Flow diagrammasi va shartli qaror tarmoqlari',
    caption:
      'UX flow foydalanuvchi harakatlari bilan birga qaror nuqtalarini («Ha» / «Yo‘q») va xatolikdan qaytish yo‘lini ham ko‘rsatadi. Xuddi shu tamoyil e-commerce oqimida ro‘yxatdan o‘tish va to‘lov tekshiruvida qo‘llaniladi.',
    render: () => (
      <svg
        viewBox="0 0 720 302"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="UX flow diagrammasi: Boshlash oval, Login harakat to‘rtburchagi, Parol to‘g‘rimi qaror rombi, Ha Bosh sahifa va Yo‘q Xato va qayta urinish shoxlanishlari"
      >
        <defs>
          <marker id="arrow-4-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--border-strong)" />
          </marker>
          <marker id="arrow-4-2-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--success)" />
          </marker>
          <marker id="arrow-4-2-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--danger)" />
          </marker>
        </defs>

        {/* Legend bar */}
        <rect x="24" y="14" width="672" height="32" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1" />

        <text x="42" y="34" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600" letterSpacing="0.06em">
          SHARTLI BELGILAR:
        </text>

        <rect x="172" y="22" width="28" height="16" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.25" />
        <text x="208" y="34" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
          Boshlash / Yakun (oval)
        </text>

        <rect x="366" y="22" width="24" height="16" rx="3" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
        <text x="398" y="34" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
          Harakat / Ekran
        </text>

        <polygon
          points="530,20 544,30 530,40 516,30"
          fill="var(--warning-soft)"
          stroke="var(--warning-border)"
          strokeWidth="1.25"
        />
        <text x="553" y="34" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
          Qaror nuqtasi (romb)
        </text>

        {/* Main Flowchart */}
        {/* 1. Start Oval */}
        <rect
          x="26"
          y="108"
          width="96"
          height="48"
          rx="24"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeWidth="1.5"
        />
        <text x="74" y="129" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          Boshlash
        </text>
        <text x="74" y="143" textAnchor="middle" fill="var(--accent-fg)" fontFamily="var(--font-sans)" fontSize="9" opacity="0.85">
          Ilovaga kirish
        </text>

        {/* Arrow Start -> Login */}
        <line x1="122" y1="132" x2="158" y2="132" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-4-2)" />

        {/* 2. Action: Login */}
        <rect
          x="162"
          y="104"
          width="126"
          height="56"
          rx="8"
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />
        <text x="225" y="129" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600">
          Login va parol
        </text>
        <text x="225" y="145" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
          Ma’lumot kiritish
        </text>

        {/* Arrow Login -> Decision */}
        <line x1="288" y1="132" x2="322" y2="132" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#arrow-4-2)" />

        {/* 3. Decision Diamond */}
        <polygon
          points="396,76 466,132 396,188 326,132"
          fill="var(--warning-soft)"
          stroke="var(--warning-border)"
          strokeWidth="1.5"
        />
        <text x="396" y="129" textAnchor="middle" fill="var(--warning-fg)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          Parol
        </text>
        <text x="396" y="144" textAnchor="middle" fill="var(--warning-fg)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
          to‘g‘rimi?
        </text>

        {/* Branch RIGHT: Ha */}
        <line x1="466" y1="132" x2="540" y2="132" stroke="var(--success)" strokeWidth="1.5" markerEnd="url(#arrow-4-2-ok)" />
        <rect x="486" y="110" width="34" height="17" rx="4" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="0.75" />
        <text x="503" y="122" textAnchor="middle" fill="var(--success-fg)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          Ha
        </text>

        {/* Success Screen */}
        <rect
          x="544"
          y="104"
          width="150"
          height="56"
          rx="8"
          fill="var(--success-soft)"
          stroke="var(--success-border)"
          strokeWidth="1.5"
        />
        <text x="619" y="129" textAnchor="middle" fill="var(--success-fg)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
          Bosh sahifa
        </text>
        <text x="619" y="145" textAnchor="middle" fill="var(--success-fg)" fontFamily="var(--font-sans)" fontSize="9.5" opacity="0.9">
          Xarid davom etadi
        </text>

        {/* Branch DOWN: Yo'q */}
        <line x1="396" y1="188" x2="396" y2="226" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#arrow-4-2-err)" />
        <rect x="406" y="196" width="42" height="17" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="0.75" />
        <text x="427" y="208" textAnchor="middle" fill="var(--danger-fg)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          Yo‘q
        </text>

        {/* Error Box */}
        <rect
          x="320"
          y="230"
          width="152"
          height="48"
          rx="8"
          fill="var(--danger-soft)"
          stroke="var(--danger-border)"
          strokeWidth="1.5"
        />
        <text x="396" y="252" textAnchor="middle" fill="var(--danger-fg)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          Xato xabari
        </text>
        <text x="396" y="267" textAnchor="middle" fill="var(--danger-fg)" fontFamily="var(--font-sans)" fontSize="9.5" opacity="0.9">
          Parol noto‘g‘ri kiritildi
        </text>

        {/* Retry loop back to Login */}
        <path
          d="M 320 254 L 225 254 Q 213 254 213 242 L 213 164"
          fill="none"
          stroke="var(--danger)"
          strokeWidth="1.35"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-4-2-err)"
        />
        <text x="266" y="272" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9.5">
          Qayta urinish
        </text>

        {/* Context Note connecting to e-commerce 4.2.json */}
        <rect
          x="502"
          y="214"
          width="192"
          height="64"
          rx="8"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text x="514" y="232" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="600" letterSpacing="0.04em">
          ONLINE DO‘KONDA HAM:
        </text>
        <text x="514" y="249" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9.5">
          • Ro‘yxatdan o‘tganmi? (Ha / Yo‘q)
        </text>
        <text x="514" y="266" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9.5">
          • To‘lov o‘tdimi? (Yakun / Xato)
        </text>
      </svg>
    ),
  },

  '4.3': {
    title: 'Figma freymlari va interaktiv Prototype ulanishlari',
    caption:
      'Figmada har bir sahifa alohida Frame sifatida yaratiladi. Prototype rejimida tugmalarga (hotspot nuqtalariga) bog‘lanish chiziqlari ulanib, foydalanuvchi oqimi to‘liq sinovdan o‘tkaziladi.',
    render: () => (
      <svg
        viewBox="0 0 720 306"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Figma Prototype canvasidagi 5 ta frame (Bosh, Katalog, Tafsilot, Savat, To‘lov) va ular orasidagi egri ulanish chiziqlari"
      >
        <defs>
          <pattern id="dots-4-3" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="var(--border-strong)" opacity="0.5" />
          </pattern>
          <marker id="arrow-4-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
          </marker>
          <marker id="arrow-4-3-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--text-muted)" />
          </marker>
        </defs>

        {/* Figma Canvas Background */}
        <rect
          x="16"
          y="14"
          width="688"
          height="252"
          rx="10"
          fill="var(--surface-subtle)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <rect x="17" y="15" width="686" height="250" rx="9" fill="url(#dots-4-3)" />

        {/* Canvas Header */}
        <rect x="34" y="25" width="66" height="20" rx="5" fill="var(--accent)" />
        <polygon points="43,31 43,39 50,35" fill="var(--accent-on)" />
        <text x="55" y="39" fill="var(--accent-on)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          Flow 1
        </text>
        <text
          x="686"
          y="39"
          textAnchor="end"
          fill="var(--text-muted)"
          fontFamily="var(--font-mono)"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          FIGMA · PROTOTYPE REJIMI
        </text>

        {/* Frame 1: Bosh */}
        <g transform="translate(44, 72)">
          <text x="0" y="-7" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">
            # Bosh
          </text>
          <rect width="104" height="142" rx="7" fill="var(--surface)" stroke="var(--accent-border)" strokeWidth="1.5" />
          <rect x="10" y="10" width="84" height="10" rx="3" fill="var(--surface-subtle)" />
          <rect x="10" y="28" width="84" height="36" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.75" />
          <rect x="10" y="72" width="38" height="24" rx="3" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="56" y="72" width="38" height="24" rx="3" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="10" y="106" width="84" height="20" rx="4" fill="var(--accent)" />
          <text x="52" y="119" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="8.5" fontWeight="600">
            Katalogga →
          </text>
        </g>

        {/* Frame 2: Katalog */}
        <g transform="translate(176, 72)">
          <text x="0" y="-7" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">
            # Katalog
          </text>
          <rect width="104" height="142" rx="7" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <rect x="10" y="10" width="84" height="12" rx="3" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          {/* 2x2 grid */}
          <rect x="10" y="30" width="39" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
          <rect x="55" y="30" width="39" height="44" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="10" y="82" width="39" height="44" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="55" y="82" width="39" height="44" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
        </g>

        {/* Frame 3: Tafsilot */}
        <g transform="translate(308, 72)">
          <text x="0" y="-7" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">
            # Tafsilot
          </text>
          <rect width="104" height="142" rx="7" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <rect x="10" y="10" width="84" height="50" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <line x1="10" y1="10" x2="94" y2="60" stroke="var(--border)" strokeWidth="1" />
          <line x1="94" y1="10" x2="10" y2="60" stroke="var(--border)" strokeWidth="1" />
          <rect x="10" y="68" width="62" height="7" rx="2" fill="var(--border-strong)" opacity="0.7" />
          <rect x="10" y="80" width="84" height="5" rx="2" fill="var(--surface-hover)" />
          <rect x="10" y="90" width="52" height="5" rx="2" fill="var(--surface-hover)" />
          <rect x="10" y="108" width="84" height="20" rx="4" fill="var(--accent)" />
          <text x="52" y="121" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="8.5" fontWeight="600">
            Savatga
          </text>
        </g>

        {/* Frame 4: Savat */}
        <g transform="translate(440, 72)">
          <text x="0" y="-7" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">
            # Savat
          </text>
          <rect width="104" height="142" rx="7" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <rect x="10" y="12" width="84" height="26" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="16" y="18" width="14" height="14" rx="2" fill="var(--border-strong)" opacity="0.55" />
          <rect x="36" y="19" width="44" height="5" rx="2" fill="var(--border-strong)" opacity="0.65" />
          <rect x="10" y="45" width="84" height="26" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="16" y="51" width="14" height="14" rx="2" fill="var(--border-strong)" opacity="0.55" />
          <rect x="36" y="52" width="44" height="5" rx="2" fill="var(--border-strong)" opacity="0.65" />
          <line x1="10" y1="84" x2="94" y2="84" stroke="var(--border)" strokeWidth="1" />
          <rect x="10" y="92" width="46" height="6" rx="2" fill="var(--text-muted)" opacity="0.5" />
          <rect x="10" y="108" width="84" height="20" rx="4" fill="var(--accent)" />
          <text x="52" y="121" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="8.5" fontWeight="600">
            To‘lovga
          </text>
        </g>

        {/* Frame 5: To'lov */}
        <g transform="translate(572, 72)">
          <text x="0" y="-7" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">
            # To‘lov
          </text>
          <rect width="104" height="142" rx="7" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <rect x="10" y="12" width="84" height="18" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="10" y="38" width="84" height="18" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="10" y="64" width="40" height="18" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="54" y="64" width="40" height="18" rx="4" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <rect x="10" y="92" width="84" height="10" rx="3" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="0.75" />
          <rect x="10" y="108" width="84" height="20" rx="4" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1" />
          <text x="52" y="121" textAnchor="middle" fill="var(--success-fg)" fontFamily="var(--font-sans)" fontSize="8.5" fontWeight="600">
            Tasdiqlash
          </text>
        </g>

        {/* Curved Prototype Noodles */}
        <path
          d="M 138 188 C 162 188, 152 126, 174 126"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.6"
          markerEnd="url(#arrow-4-3)"
        />
        <path
          d="M 225 124 C 266 124, 282 142, 306 142"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.6"
          markerEnd="url(#arrow-4-3)"
        />
        <path
          d="M 402 190 C 424 190, 416 126, 438 126"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.6"
          markerEnd="url(#arrow-4-3)"
        />
        <path
          d="M 534 190 C 556 190, 548 134, 570 134"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.6"
          markerEnd="url(#arrow-4-3)"
        />

        {/* Hotspot Dots */}
        <circle cx="138" cy="188" r="4.5" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5" />
        <circle cx="225" cy="124" r="4.5" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5" />
        <circle cx="402" cy="190" r="4.5" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5" />
        <circle cx="534" cy="190" r="4.5" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1.5" />

        {/* Return dashed curve */}
        <path
          d="M 624 214 C 624 252, 96 252, 96 216"
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth="1.25"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-4-3-muted)"
        />
        <rect x="296" y="236" width="128" height="17" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="0.75" />
        <text x="360" y="248" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9">
          Bosh sahifaga qaytish
        </text>

        {/* Bottom Legend */}
        <circle cx="132" cy="287" r="4" fill="var(--accent)" stroke="var(--surface)" strokeWidth="1" />
        <text x="142" y="291" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
          Hotspot (interaktiv tugma)
        </text>

        <line x1="306" y1="287" x2="334" y2="287" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow-4-3)" />
        <text x="342" y="291" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
          On Tap → Navigate to
        </text>

        <line x1="484" y1="287" x2="512" y2="287" stroke="var(--text-muted)" strokeWidth="1.25" strokeDasharray="4 3" markerEnd="url(#arrow-4-3-muted)" />
        <text x="520" y="291" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
          Qaytish oqimi
        </text>
      </svg>
    ),
  },

  '4.4': {
    title: 'Mobil ilova prototipi: e-commerce xarid oqimi',
    caption:
      'Mobil prototip foydalanuvchining bosh ekrandan buyurtma tasdig‘igacha bo‘lgan 5 bosqichli yo‘lini ko‘rsatadi. Pastki Tab bar esa asosiy bo‘limlar orasida bir qo‘l bilan tez o‘tishni ta’minlaydi.',
    render: () => {
      const renderTabBar = (x: number, y: number, activeIdx: number) => (
        <g transform={`translate(${x}, ${y})`}>
          <line x1="0" y1="0" x2="110" y2="0" stroke="var(--border)" strokeWidth="0.9" />
          {[18, 42, 68, 92].map((cx, idx) => (
            <circle
              key={idx}
              cx={cx}
              cy="12"
              r={idx === activeIdx ? 4 : 3}
              fill={idx === activeIdx ? 'var(--accent)' : 'none'}
              stroke={idx === activeIdx ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="1.2"
            />
          ))}
        </g>
      );

      const screens = [
        { x: 28, badge: '1 · BOSH EKRAN', l1: 'Qidiruv, banner,', l2: 'asosiy navigatsiya' },
        { x: 166, badge: '2 · KATALOG', l1: 'Ko‘rish, solishtirish,', l2: 'mahsulot tanlash' },
        { x: 304, badge: '3 · MAHSULOT', l1: 'Tafsilot, narx va', l2: 'savatga qo‘shish' },
        { x: 442, badge: '4 · SAVAT', l1: 'Sonini o‘zgartirish,', l2: 'umumiy summa' },
        { x: 580, badge: '5 · TASDIQ', l1: 'Buyurtma va to‘lov', l2: 'muvaffaqiyatli' },
      ];

      return (
        <svg
          viewBox="0 0 720 318"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="5 ta kichik smartfon prototipi: Bosh ekran, Katalog, Mahsulot, Savat va Buyurtma tasdig‘i, pastki Tab bar va o‘tish o‘qlari bilan"
        >
          <defs>
            <marker id="arrow-4-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Step labels above phones */}
          {screens.map((s) => (
            <text
              key={s.badge}
              x={s.x + 56}
              y="22"
              textAnchor="middle"
              fill={s.badge.includes('TASDIQ') ? 'var(--success-fg)' : 'var(--text-muted)'}
              fontFamily="var(--font-mono)"
              fontSize="8.8"
              fontWeight="600"
              letterSpacing="0.03em"
            >
              {s.badge}
            </text>
          ))}

          {/* Arrows between phones */}
          {[142, 280, 418, 556].map((ax) => (
            <line
              key={ax}
              x1={ax}
              y1="142"
              x2={ax + 20}
              y2="142"
              stroke="var(--accent)"
              strokeWidth="1.5"
              markerEnd="url(#arrow-4-4)"
            />
          ))}

          {/* Phone 1: Bosh ekran */}
          <g transform="translate(28, 32)">
            <rect width="112" height="218" rx="16" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="40" y="8" width="32" height="4" rx="2" fill="var(--border-strong)" />
            {/* Search */}
            <rect x="10" y="22" width="92" height="18" rx="9" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.9" />
            <circle cx="20" cy="31" r="3" fill="none" stroke="var(--text-muted)" strokeWidth="1" />
            <rect x="28" y="29" width="40" height="4" rx="2" fill="var(--border-strong)" />
            {/* Hero banner */}
            <rect x="10" y="48" width="92" height="52" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.9" />
            <text x="18" y="69" fill="var(--accent-fg)" fontFamily="var(--font-sans)" fontSize="9.5" fontWeight="700">
              Yangi kolleksiya
            </text>
            <rect x="18" y="76" width="42" height="14" rx="4" fill="var(--accent)" />
            <text x="39" y="85.5" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="7.2" fontWeight="600">
              Ko‘rish
            </text>
            {/* Popular cards */}
            <text x="10" y="116" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="8.5" fontWeight="700">
              Ommabop
            </text>
            <rect x="10" y="122" width="43" height="58" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.9" />
            <rect x="15" y="127" width="33" height="28" rx="3" fill="var(--surface)" />
            <rect x="15" y="161" width="28" height="4" rx="1.5" fill="var(--border-strong)" />
            <rect x="15" y="169" width="20" height="4" rx="1.5" fill="var(--accent-border)" />

            <rect x="59" y="122" width="43" height="58" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.9" />
            <rect x="64" y="127" width="33" height="28" rx="3" fill="var(--surface)" />
            <rect x="64" y="161" width="28" height="4" rx="1.5" fill="var(--border-strong)" />
            <rect x="64" y="169" width="20" height="4" rx="1.5" fill="var(--accent-border)" />
            {renderTabBar(1, 189, 0)}
          </g>

          {/* Phone 2: Katalog */}
          <g transform="translate(166, 32)">
            <rect width="112" height="218" rx="16" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="40" y="8" width="32" height="4" rx="2" fill="var(--border-strong)" />
            <text x="10" y="30" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="9.5" fontWeight="700">
              Katalog
            </text>
            {/* Filter chips */}
            <rect x="10" y="37" width="38" height="14" rx="7" fill="var(--accent)" />
            <text x="29" y="46.5" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="7" fontWeight="600">
              Barchasi
            </text>
            <rect x="52" y="37" width="28" height="14" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
            <rect x="84" y="37" width="18" height="14" rx="7" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
            {/* 2x2 product grid */}
            {[
              [10, 59, true],
              [59, 59, false],
              [10, 124, false],
              [59, 124, false],
            ].map(([cx, cy, hi], idx) => (
              <g key={idx} transform={`translate(${cx as number}, ${cy as number})`}>
                <rect
                  width="43"
                  height="58"
                  rx="5"
                  fill={hi ? 'var(--accent-soft)' : 'var(--surface-subtle)'}
                  stroke={hi ? 'var(--accent-border)' : 'var(--border)'}
                  strokeWidth={hi ? 1.1 : 0.85}
                />
                <rect x="5" y="5" width="33" height="28" rx="3" fill="var(--surface)" />
                <rect x="5" y="39" width="29" height="4" rx="1.5" fill="var(--border-strong)" />
                <rect x="5" y="47" width="18" height="4" rx="1.5" fill={hi ? 'var(--accent)' : 'var(--accent-border)'} />
              </g>
            ))}
            {renderTabBar(1, 189, 1)}
          </g>

          {/* Phone 3: Mahsulot */}
          <g transform="translate(304, 32)">
            <rect width="112" height="218" rx="16" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="40" y="8" width="32" height="4" rx="2" fill="var(--border-strong)" />
            {/* Big image */}
            <rect x="10" y="22" width="92" height="72" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.9" />
            <path d="M 44 64 C 44 48, 68 48, 68 64" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="40" y="60" width="7" height="13" rx="3" fill="var(--accent)" />
            <rect x="65" y="60" width="7" height="13" rx="3" fill="var(--accent)" />
            {/* Info */}
            <text x="10" y="111" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="9.5" fontWeight="700">
              Simsiz quloqchin
            </text>
            <text x="10" y="124" fill="var(--accent-fg)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              490 000 so‘m
            </text>
            {/* Color dots */}
            <circle cx="15" cy="138" r="4" fill="var(--accent)" />
            <circle cx="27" cy="138" r="4" fill="var(--text-muted)" />
            <circle cx="39" cy="138" r="4" fill="var(--border-strong)" />
            <rect x="10" y="148" width="92" height="4" rx="2" fill="var(--surface-hover)" />
            {/* Add to cart CTA */}
            <rect x="10" y="160" width="92" height="22" rx="6" fill="var(--accent)" />
            <text x="56" y="174" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="8.5" fontWeight="600">
              Savatga qo‘shish
            </text>
            {renderTabBar(1, 189, 1)}
          </g>

          {/* Phone 4: Savat */}
          <g transform="translate(442, 32)">
            <rect width="112" height="218" rx="16" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="40" y="8" width="32" height="4" rx="2" fill="var(--border-strong)" />
            <text x="10" y="30" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="9.5" fontWeight="700">
              Savat (2)
            </text>
            {/* Item 1 */}
            <rect x="10" y="39" width="92" height="40" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.85" />
            <rect x="16" y="46" width="22" height="26" rx="4" fill="var(--accent-soft)" />
            <rect x="44" y="47" width="48" height="5" rx="2" fill="var(--border-strong)" />
            <rect x="44" y="59" width="36" height="12" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="0.75" />
            <text x="62" y="68" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="7.5" fontWeight="600">
              − 1 +
            </text>
            {/* Item 2 */}
            <rect x="10" y="85" width="92" height="40" rx="6" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.85" />
            <rect x="16" y="92" width="22" height="26" rx="4" fill="var(--surface-hover)" />
            <rect x="44" y="93" width="44" height="5" rx="2" fill="var(--border-strong)" />
            <rect x="44" y="105" width="36" height="12" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="0.75" />
            <text x="62" y="114" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="7.5" fontWeight="600">
              − 1 +
            </text>
            {/* Total */}
            <line x1="10" y1="136" x2="102" y2="136" stroke="var(--border)" strokeWidth="0.9" />
            <text x="10" y="150" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="8">
              Jami:
            </text>
            <text x="102" y="150" textAnchor="end" fill="var(--text)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700">
              490k
            </text>
            {/* Checkout button */}
            <rect x="10" y="160" width="92" height="22" rx="6" fill="var(--accent)" />
            <text x="56" y="174" textAnchor="middle" fill="var(--accent-on)" fontFamily="var(--font-sans)" fontSize="8.5" fontWeight="600">
              Rasmiylashtirish
            </text>
            {renderTabBar(1, 189, 2)}
          </g>

          {/* Phone 5: Buyurtma tasdig'i */}
          <g transform="translate(580, 32)">
            <rect width="112" height="218" rx="16" fill="var(--surface)" stroke="var(--success-border)" strokeWidth="1.5" />
            <rect x="40" y="8" width="32" height="4" rx="2" fill="var(--border-strong)" />
            {/* Check circle */}
            <circle cx="56" cy="70" r="22" fill="var(--success-soft)" stroke="var(--success-border)" strokeWidth="1.5" />
            <path
              d="M 46 70 L 53 77 L 66 63"
              fill="none"
              stroke="var(--success)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="56" y="110" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="10" fontWeight="700">
              Qabul qilindi!
            </text>
            <rect x="26" y="119" width="60" height="16" rx="8" fill="var(--success-soft)" />
            <text x="56" y="130" textAnchor="middle" fill="var(--success-fg)" fontFamily="var(--font-mono)" fontSize="8.2" fontWeight="700">
              #1042
            </text>
            <text x="56" y="149" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="7.5">
              Yetkazib berish yo‘lda
            </text>
            <rect x="10" y="160" width="92" height="22" rx="6" fill="var(--surface-subtle)" stroke="var(--border-strong)" strokeWidth="1" />
            <text x="56" y="174" textAnchor="middle" fill="var(--text)" fontFamily="var(--font-sans)" fontSize="8.2" fontWeight="600">
              Bosh sahifaga
            </text>
            {renderTabBar(1, 189, 0)}
          </g>

          {/* Screen descriptions */}
          {screens.map((s) => (
            <g key={`cap-${s.badge}`}>
              <text x={s.x + 56} y="268" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="9.2">
                {s.l1}
              </text>
              <text x={s.x + 56} y="281" textAnchor="middle" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="9">
                {s.l2}
              </text>
            </g>
          ))}

          {/* Shared Tab Bar Legend Pill */}
          <rect x="210" y="292" width="300" height="18" rx="9" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="0.75" />
          <text x="360" y="304" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="8.5">
            Pastki Tab bar:  ● Faol bo‘lim   ○ Boshqa bo‘limlar
          </text>
        </svg>
      );
    },
  },
};
