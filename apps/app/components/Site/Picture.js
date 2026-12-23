/**
 * A picture with a wide version and, optionally, a tall one for phones.
 * Files live in public/ as <name>-<width>.webp and <name>-tall-<width>.webp.
 */
export default function Picture({ src, widths, tall, alt = '', width, height, sizes = '100vw', priority = false, className }) {
  const set = (name, list) => list.map((w) => `${name}-${w}.webp ${w}w`).join(', ');
  return (
    <picture>
      {tall ? <source media="(max-width: 734px)" srcSet={set(`${src}-tall`, tall)} sizes="100vw" width={1000} height={1600} /> : null}
      <img
        className={className}
        src={`${src}-${widths[widths.length - 1]}.webp`}
        srcSet={set(src, widths)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
