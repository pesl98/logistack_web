import { cn } from '@/lib/utils'

type SectionHeaderProps = {
  overline?: string
  title: string
  description?: string
  className?: string
}

export function SectionHeader({
  overline,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-12', className)}>
      {overline && (
        <span className="block font-sans text-label-md uppercase text-text-secondary mb-3">
          {overline}
        </span>
      )}
      <h2 className="font-serif text-display-md text-text-primary mb-4">
        {title}
      </h2>
      {description && (
        <p className="font-sans text-body-lg text-text-secondary max-w-2xl">
          {description}
        </p>
      )}
    </div>
  )
}
