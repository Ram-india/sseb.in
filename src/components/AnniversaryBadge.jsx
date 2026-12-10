export default function AnniversaryBadge({ compact = false, onDark = false, className = '' }) {
  const imageClass =
    'relative z-0 block h-full w-full animate-anniversaryGlow object-contain transition-transform duration-300 ease-out'

  return (
    <span
      className={`anniversary-mark group/anniversary relative isolate block shrink-0 ${
        compact ? 'h-11 w-11 sm:h-12 sm:w-12' : 'h-32 w-32 sm:h-40 sm:w-40'
      } ${className}`}
    >
      <img
        src="/assets/img/45-years-anniversary-light.png"
        alt="45th Years Anniversary"
        width="360"
        height="342"
        className={`${imageClass} ${onDark ? 'hidden' : 'dark:hidden'}`}
      />
      <img
        src="/assets/img/45-years-anniversary.png"
        alt="45th Years Anniversary"
        width="360"
        height="342"
        className={`${imageClass} ${onDark ? '' : 'hidden dark:block'}`}
      />
      <span className="anniversary-mark__shine" aria-hidden="true" />
    </span>
  )
}
