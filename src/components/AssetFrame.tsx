import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Image inside a thin gold hairline frame with optional micro caption. */
export function AssetFrame({
  src,
  alt,
  width,
  height,
  caption,
  sizes = "(max-width: 768px) 100vw, 60vw",
  priority = false,
  className,
}: Props) {
  return (
    <figure className={className}>
      <div className="border border-gold/35 p-1.5 md:p-2">
        <div className="relative overflow-hidden bg-ink-soft">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            priority={priority}
            className="block h-auto w-full"
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="label-micro mt-3 text-ivory-faint">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
