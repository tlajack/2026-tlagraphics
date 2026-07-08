import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.mainFooter}>
        <div className={styles.col}>
          <span className={`spec ${styles.label}`}>Studio</span>
          <address className={styles.address}>
            <strong>TLA Graphics Ltd.</strong>
            <br />
            4 Paisley Lane
            <br />
            Uxbridge, ON L9P 0G5
          </address>
        </div>
        <div className={styles.col}>
          <span className={`spec ${styles.label}`}>Contact</span>
          <div className={styles.contact}>
            <a href="tel:+1-905-726-2660" className={styles.link}>
              +1 (905) 726-2660
            </a>
            <a href="mailto:info@tlagraphics.ca" className={styles.link}>
              info@tlagraphics.ca
            </a>
            <a
              href="https://www.dropbox.com/request/FL93CCTD7UCysvFI2Pp6"
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              File Upload
            </a>
          </div>
        </div>
        <div className={styles.col}>
          <span className={`spec ${styles.label}`}>Navigate</span>
          <Link href="#top" className={styles.link}>
            To the top <span aria-hidden="true">&uarr;</span>
          </Link>
        </div>
      </div>
      <div className={styles.copy}>
        <p className={`spec ${styles.copyInner}`}>
          &copy; {new Date().getFullYear()} TLA Graphics &middot; All rights
          reserved
        </p>
      </div>
    </footer>
  );
}
