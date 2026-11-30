function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col ${alignClass}`}>
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-red">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-3xl font-semibold uppercase leading-tight tracking-wide text-brand sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 max-w-2xl text-base leading-relaxed text-neutral-600 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
      <span
        className={`mt-4 block h-0.5 w-12 bg-brand-red ${
          align === 'center' ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
    </div>
  )
}

export default SectionHeading
