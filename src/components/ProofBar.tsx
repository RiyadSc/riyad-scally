import Image from "next/image";

const logos = [
  {
    src: "/BHCC_Logo_redbl__2_-removebg-preview.png",
    alt: "Bunker Hill Community College",
    width: 220,
    height: 52,
  },
  {
    src: "/EasyALogo.png",
    alt: "EasyA",
    width: 56,
    height: 56,
  },
  {
    src: "/Consensus_Logoreview.png",
    alt: "Consensus",
    width: 200,
    height: 48,
  },
  {
    src: "/Babson-logo.png",
    alt: "Babson College",
    width: 120,
    height: 64,
  },
  {
    src: "/IronStampLogov3.png",
    alt: "IronStamp",
    width: 160,
    height: 52,
  },
];

export function ProofBar() {
  return (
    <section className="border-t border-hairline overflow-hidden py-8 md:py-10">
      <div
        className="group flex"
        aria-label="Featured in / associated with"
      >
        <div
          className="animate-marquee flex shrink-0 items-center gap-24 pr-24
            group-hover:[animation-play-state:paused]"
        >
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex h-20 shrink-0 items-center justify-center md:h-24"
              aria-hidden={i >= logos.length}
            >
              <Image
                src={logo.src}
                alt={i < logos.length ? logo.alt : ""}
                width={logo.width * 1.5}
                height={logo.height * 1.5}
                className="h-16 w-auto max-w-[260px] object-contain transition duration-300 ease-luxe
                  md:h-20 md:max-w-[300px]
                  filter-[brightness(0)_opacity(0.45)]
                  hover:scale-[1.06] hover:filter-[brightness(0)_opacity(1)]
                  dark:filter-[brightness(0)_invert(1)_opacity(0.55)]
                  dark:hover:filter-[brightness(0)_invert(1)_opacity(1)]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
