import Image from "next/image";

type Logo = {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** Full color — only for logos visible on both light and dark backgrounds */
  color?: boolean;
};

const logos: Logo[] = [
  { src: "/Babson-logo.png", alt: "Babson College", w: 180, h: 60 },
  { src: "/Harvard_University_shield.png", alt: "Harvard University", w: 60, h: 60, color: true },
  { src: "/EasyALogo.png", alt: "EasyA", w: 120, h: 60 },
  { src: "/Consensus_Logoreview.png", alt: "Consensus", w: 180, h: 40 },
  { src: "/IronStampLogov3.png", alt: "IronStamp", w: 140, h: 50, color: true },
  { src: "/BHCC_Logo_redbl__2_-removebg-preview.png", alt: "Bunker Hill Community College", w: 160, h: 55 },
];

const logoClass =
  "block h-12 w-auto max-w-[200px] object-contain md:h-16 md:max-w-[260px]";

function logoTreatment(logo: Logo) {
  if (logo.color) return "logo-color";
  return "logo-mono";
}

function Track() {
  return (
    <div className="flex shrink-0 items-center gap-24 md:gap-32" aria-hidden>
      {logos.map((l) => (
        <div key={l.src} className="flex h-16 shrink-0 items-center md:h-20">
          <Image
            src={l.src}
            alt={l.alt}
            width={l.w}
            height={l.h}
            sizes="240px"
            className={`${logoTreatment(l)} ${logoClass}`}
          />
        </div>
      ))}
    </div>
  );
}

export function InstitutionLogos() {
  return (
    <section className="border-y border-line py-12 md:py-16" aria-label="Institutions">
      <div className="logo-marquee-mask relative overflow-hidden">
        <div className="logo-marquee flex w-max gap-24 md:gap-32">
          <Track />
          <Track />
          <Track />
        </div>
      </div>
    </section>
  );
}
