import Image from "next/image";

const galleryItems = [
  {
    title: "Low Fade",
    duration: "45 min",
    alt: "Low fade haircut with textured top",
    src: "/forme-assets/gallery-low-fade.jpeg",
  },
  {
    title: "Classic Haircut",
    duration: "45 min",
    alt: "Classic scissor haircut with natural movement",
    src: "/forme-assets/gallery-classic-cut.jpeg",
  },
  {
    title: "Beard & Skin Fade",
    duration: "60 min",
    alt: "Sharp beard grooming and skin fade",
    src: "/forme-assets/gallery-beard-fade.jpeg",
  },
  {
    title: "High Fade",
    duration: "45 min",
    alt: "Clean high fade with sharp hairline",
    src: "/forme-assets/gallery-high-fade.jpeg",
  },
];

export function GallerySection() {
  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-20 flex flex-col gap-6 md:gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-end">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <span className="font-label text-[12px] leading-[16px] tracking-widest font-semibold text-light-secondary uppercase">
              The Standard
            </span>
            <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.5px] md:text-[44px] md:leading-[48px] md:tracking-[-0.8px] font-bold text-light-on-surface text-balance">
              Architectural grooming in the heart of Los Angeles.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="font-body text-[14px] leading-[22px] md:text-[16px] md:leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
              FORME is built for clients who value consistency. Every cut starts with a focused consultation, clean sectioning, and sharp detailing tailored to your hair texture and head shape.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {galleryItems.map((item) => (
            <figure key={item.title} className="flex flex-col gap-2 md:gap-3">
              <div className="relative w-full h-48 md:h-80 overflow-hidden rounded border border-light-outline-variant bg-light-surface-container">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-200 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-light-on-surface">
                  {item.title}
                </span>
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium text-light-on-surface-variant tabular-nums">
                  {item.duration}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
