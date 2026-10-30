import Image, { type StaticImageData } from "next/image";

/** Full-bleed photo behind a section, with a tint on top so text stays readable.
 *  Phones get the smaller `mobile` file. The parent needs `relative isolate overflow-hidden`. */
export default function Backdrop({
  src,
  tint,
  className = "",
  eager = false,
}: {
  src: { desktop: StaticImageData; mobile: StaticImageData };
  tint: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <>
      {/* positioned so it never takes a cell when the section is a grid or flex row */}
      <picture className="absolute inset-0 -z-20">
        <source media="(max-width: 767px)" srcSet={src.mobile.src} />
        <Image
          src={src.desktop}
          alt=""
          fill
          loading={eager ? "eager" : "lazy"}
          placeholder="blur"
          sizes="100vw"
          className={`object-cover ${className}`}
        />
      </picture>
      <div className={`absolute inset-0 -z-10 ${tint}`} aria-hidden />
    </>
  );
}
