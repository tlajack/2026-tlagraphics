import Link from "next/link";
import Image from "next/image";
import HeroCarousel from "./components/HeroCarousel";
import ServiceCard from "./components/ServiceCard";
import ClientLogoBar from "./components/ClientLogoBar";
import { serviceCategories } from "./lib/services-data";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <HeroCarousel />

      {/* 01 — Studio intro · paper ground */}
      <section className={styles.intro}>
        <div className="container">
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>
              Transforming Ideas into Stunning Visuals
            </h2>
            <span className={`spec ${styles.sectionIndex}`}>01 / Studio</span>
          </div>
          <p className={styles.lede}>
            TLA Graphics is a full-service graphics and signage company serving
            Ontario businesses with visual merchandising, marketing collateral,
            decorative films, and custom signage solutions.
          </p>
        </div>
      </section>

      {/* 02 — Services · ink ground */}
      <section className={styles.services}>
        <div className="container">
          <div className={`${styles.sectionHead} ${styles.sectionHeadDark}`}>
            <h2 className={styles.sectionTitle}>Our Services</h2>
            <span className={`spec ${styles.sectionIndexDark}`}>
              02 / Services
            </span>
          </div>
          <div className={styles.serviceGrid}>
            {serviceCategories.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.description}
                href={`/services/${service.slug}`}
                imageSrc={service.heroImage}
                imageAlt={service.heroImageAlt}
              />
            ))}
          </div>
          <div className={styles.ctaWrapper}>
            <Link href="/services" className="btn btnOutlineDark">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <ClientLogoBar />

      {/* 03 — Start a project · blade banner (the page's one 60° device) */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.bladeBanner}>
            <Image
              src="/images/homepage/dosequis-04.jpg"
              alt="Dos Equis backlit display by TLA Graphics"
              width={1200}
              height={800}
              className={styles.bladeImage}
              sizes="(max-width: 1280px) 100vw, 1184px"
              quality={70}
            />
            <div className={styles.blade}>
              <span className={`spec ${styles.bladeSpec}`}>
                03 / Start a project
              </span>
              <h2 className={styles.ctaHeading}>
                Ready to Start Your Project?
              </h2>
              <p className={styles.ctaText}>
                From custom single-piece orders to duplicates in the thousands
                — we do it all. Let us bring your ideas to life.
              </p>
              <div className={styles.ctaBtnRow}>
                <Link href="/contact" className="btn btnSignal">
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
