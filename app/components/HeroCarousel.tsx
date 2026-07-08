"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import styles from "./HeroCarousel.module.css";

const slides = [
  {
    src: "/images/homepage/IMG_7353-hd.jpg",
    alt: "Nike Yorkdale storefront window graphics by TLA Graphics",
    label: "Retail environments · Toronto",
  },
  {
    src: "/images/homepage/wallgraphics.jpg",
    alt: "Escalator wall graphic takeover installed by TLA Graphics",
    label: "Wall graphics · Environment",
  },
  {
    src: "/images/homepage/CanadaGoose-01-1200x800.jpg",
    alt: "Canada Goose merchandise display by TLA Graphics",
    label: "Custom merchandise display · Craft",
  },
  {
    src: "/images/homepage/signage-2400x1600.jpg",
    alt: "Custom signage fabricated and installed by TLA Graphics",
    label: "Signage · Fabricated + installed",
  },
];

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, rootNode: (emblaRoot: HTMLElement) => emblaRoot.parentElement! }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    const reinit = () => setTimeout(() => emblaApi.reInit(), 300);
    window.addEventListener("orientationchange", reinit);
    return () => {
      emblaApi.off("select", onSelect);
      window.removeEventListener("orientationchange", reinit);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className={styles.hero} aria-label="Portfolio showcase carousel">
      <div className={styles.embla} ref={emblaRef}>
        <div className={styles.emblaContainer}>
          {slides.map((slide, i) => (
            <div key={slide.src} className={styles.slide}>
              <Image
                src={slide.src}
                alt={slide.alt}
                width={2400}
                height={1600}
                className={styles.image}
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : undefined}
                quality={70}
                sizes="100vw"
              />
            </div>
          ))}
        </div>
      </div>

      <div className={styles.scrim} aria-hidden="true" />

      <div className={`${styles.copy} container`}>
        <span className={`${styles.specLabel} spec marker`}>
          {slides[selectedIndex].label}
        </span>
        <h1 className={styles.headline}>
          Your brand,
          <br />
          at building scale.
        </h1>
        <p className={styles.subline}>
          Design, print, fabrication and certified installation — one team, one
          tolerance.
        </p>
        <Link href="/portfolio" className="btn btnSignal">
          See the work <span className={styles.arrow} aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
