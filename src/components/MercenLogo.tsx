type MercenLogoProps = {
  size?: number
  className?: string
}

export function MercenLogo({ size = 32, className = '' }: MercenLogoProps) {
  return (
    <img
      src="/mpartsLogo.png"
      alt=""
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      aria-hidden
    />
  )
}