/** Renders a symbol from <SvgSprite />. */
export function Icon({ name, className = 'i' }: { name: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

/** Logo mark + wordmark, used in the header and footer. */
export function BrandLockup({ name, tag }: { name: string; tag: string }) {
  return (
    <>
      <Icon name="logo" className="brand__mark" />
      <span className="brand__text">
        <span className="brand__name">{name}</span>
        <span className="brand__tag">{tag}</span>
      </span>
    </>
  );
}
