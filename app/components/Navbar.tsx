import Link from "next/link";
import Image from "next/image";
import NavbarMobileToggle from "./NavbarMobileToggle";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.header} id="top">
      <div className={styles.inner}>
        <Link href="/" aria-label="TLA Graphics home">
          <Image
            className={styles.logo}
            src="/brand/logos/tla-logo-horizontal-oneColour-white.svg"
            alt="TLA Graphics"
            width={200}
            height={26}
            priority
          />
        </Link>
        <NavbarMobileToggle />
      </div>
    </header>
  );
}
