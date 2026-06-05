import Image from "next/image";

export function Portrait({
  caption,
  className,
  ratio = "aspect-[4/5]",
  src,
  alt = "Portrait",
}: {
  caption?: string;
  className?: string;
  ratio?: string;
  src?: string;
  alt?: string;
}) {
  return (
    <figure className={className}>
      <div
        className={`relative ${ratio} overflow-hidden rounded-[4px] border border-hairline`}
        style={
          src
            ? undefined
            : {
                background:
                  "linear-gradient(155deg, #cfc8b8 0%, #b6afa0 48%, #8f897c 100%)",
              }
        }
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority
            className="object-cover object-[center_15%]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 90% at 30% 20%, rgba(247,243,234,0.35), transparent 55%), radial-gradient(120% 120% at 80% 100%, rgba(17,17,17,0.28), transparent 60%)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="font-serif text-[28vw] leading-none text-obsidian/10 md:text-[10rem]"
                aria-hidden
              >
                RS
              </span>
            </div>
          </>
        )}
        <div
          className="absolute inset-0 opacity-[0.08] mix-blend-multiply"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal/60">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
