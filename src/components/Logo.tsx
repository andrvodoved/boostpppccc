export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bn-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="0.5" stopColor="#ffb020" />
          <stop offset="1" stopColor="#ff6a10" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="#111116" stroke="url(#bn-g)" strokeWidth="1.5" />
      <path d="M22.5 6 11 22h8l-2 12 12-17h-8l1.5-11Z" fill="url(#bn-g)" />
    </svg>
  );
}
