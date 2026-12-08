import logoUrl from '../../assets/brand/teens-it-school-logo.png'

interface LogoProps {
  className?: string
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <span className={`brand-logo ${className}`}>
      <img
        className="brand-photo"
        src={logoUrl}
        alt=""
        width={512}
        height={512}
        decoding="async"
        draggable={false}
      />
    </span>
  )
}
