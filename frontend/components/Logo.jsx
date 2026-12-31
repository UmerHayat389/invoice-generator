// size = height of the icon in pixels. The name grows with it.
export default function Logo({ size = 36, light = false }) {
  return (
    <span className="inline-flex items-center" style={{ gap: size * 0.25 }}>
      <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <rect x="3" y="9" width="22" height="26" rx="4" fill="#f2b84b" transform="rotate(-10 14 22)" />
        <rect x="10" y="3" width="23" height="29" rx="4" fill={light ? '#fff' : '#102a24'} />
        <path d="M15 11h13M15 17h13M15 24h7" stroke={light ? '#102a24' : '#fff'} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span className="font-display font-bold" style={{ fontSize: size * 0.58, color: light ? '#fff' : '#102a24' }}>InvoiceApp</span>
    </span>
  )
}
