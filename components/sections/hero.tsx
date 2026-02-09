import Image from 'next/image'
import { cn } from '@/lib/utils'
import { ButtonLink } from '@/components/ui/button'

type HeroImageProps = {
  title: string
  description?: string
  image: string
  cta?: { label: string; href: string }
  className?: string
}

export function HeroImage({
  title,
  description,
  image,
  cta,
  className,
}: HeroImageProps) {
  return (
    <section className={cn('relative min-h-[600px] flex items-end', className)}>
      <Image
        src={image}
        alt=""
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative z-10 container-wide w-full pb-16 md:pb-24">
        <h1 className="font-serif text-display-lg md:text-display-xl text-white max-w-3xl mb-6">
          {title}
        </h1>
        {description && (
          <p className="font-sans text-body-lg text-white/90 max-w-2xl mb-8">
            {description}
          </p>
        )}
        {cta && (
          <ButtonLink href={cta.href} variant="accent" withArrow>
            {cta.label}
          </ButtonLink>
        )}
      </div>
    </section>
  )
}

type HeroTextProps = {
  overline?: string
  title: string
  className?: string
}

export function HeroText({ overline, title, className }: HeroTextProps) {
  return (
    <section className={cn('pt-32 pb-12 md:pb-16', className)}>
      <div className="container-wide">
        {overline && (
          <span className="block font-sans text-label-md uppercase text-text-secondary mb-4">
            {overline}
          </span>
        )}
        <h1 className="font-serif text-display-lg md:text-display-xl text-text-primary max-w-4xl">
          {title}
        </h1>
      </div>
    </section>
  )
}
