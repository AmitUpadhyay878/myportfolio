export default function Artwork({ item }) {
  const { bg, accent, secondary, label, variant } = item;

  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="200" fill={bg} />
      <circle cx="100" cy="92" r="82" fill="#fff" opacity=".07" />
      <circle cx="35" cy="35" r="22" fill={accent} opacity=".2" />
      <circle cx="167" cy="164" r="38" fill={secondary} opacity=".2" />

      {variant === 1 && (
        <>
          <rect x="33" y="42" width="134" height="112" rx="14" fill="#1d1515" />
          <rect x="33" y="42" width="134" height="25" rx="14" fill="#352525" />
          <circle cx="49" cy="55" r="4" fill="#ff6259" />
          <circle cx="62" cy="55" r="4" fill="#ffbd2e" />
          <circle cx="75" cy="55" r="4" fill="#27c93f" />
          <path
            d="M55 91l-15 12 15 12M145 91l15 12-15 12"
            fill="none"
            stroke={accent}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M114 82l-27 43" stroke="#f6efec" strokeWidth="7" strokeLinecap="round" />
        </>
      )}

      {variant === 2 && (
        <>
          <rect x="42" y="30" width="116" height="140" rx="20" fill="#211616" />
          <rect x="55" y="48" width="90" height="18" rx="5" fill={accent} opacity=".9" />
          <rect x="55" y="78" width="38" height="34" rx="6" fill={secondary} />
          <rect x="102" y="78" width="43" height="34" rx="6" fill="#f6efec" opacity=".9" />
          <rect x="55" y="123" width="90" height="10" rx="5" fill="#6d5653" />
          <rect x="55" y="142" width="64" height="10" rx="5" fill="#493635" />
        </>
      )}

      {variant === 3 && (
        <>
          <path
            d="M100 30l63 36v72l-63 36-63-36V66z"
            fill="#211616"
            stroke={accent}
            strokeWidth="5"
          />
          <circle cx="100" cy="101" r="38" fill={secondary} opacity=".9" />
          <path
            d="M82 89l-13 12 13 12M118 89l13 12-13 12M108 76l-16 50"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      <rect x="67" y="158" width="66" height="25" rx="12.5" fill="#120b0b" opacity=".92" />
      <text
        x="100"
        y="175"
        textAnchor="middle"
        fill="#fff"
        fontFamily="Urbanist, Arial"
        fontSize="11"
        fontWeight="700"
      >
        {label}
      </text>
    </svg>
  );
}
