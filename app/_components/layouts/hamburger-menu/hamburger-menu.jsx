"use client";

import Link from "next/link";
import { useContext } from "react";
import { HamburgerMenuContext } from "@/app/_context/hamburger-menu-context";
import styles from "./hamburger-menu.module.scss";
import Image from "next/image";
import { openSans } from "@/app/_utils/fonts";
import { CODEHIVE_URL, ECHIVE_URL } from "@/app/_data/data";

export default function HamburgerMenu() {
  const { hamburgerMenuIsOpen, setHamburgerMenuIsOpen } = useContext(HamburgerMenuContext);

  const closeHamburgerMenu = () => {
    setHamburgerMenuIsOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <nav className={`${styles.nav} ${hamburgerMenuIsOpen && styles.isOpen}`}>
      <div className={styles.inner}>
        <ul className={`${styles.list} ${openSans.className}`}>
          <li>
            <Link href="/#business" onClick={closeHamburgerMenu}>
              <span>BUSINESS</span>
            </Link>
          </li>
          <li>
            <Link href="/#service" onClick={closeHamburgerMenu}>
              <span>SERVICE</span>
            </Link>
          </li>
          <li>
            <Link href="/#about" onClick={closeHamburgerMenu}>
              <span>ABOUT</span>
            </Link>
          </li>
          <li>
            <Link href="/blog" onClick={closeHamburgerMenu}>
              <span>BLOG</span>
            </Link>
          </li>
          <li>
            <Link href="/#contact" onClick={closeHamburgerMenu}>
              <span>CONTACT</span>
            </Link>
          </li>
        </ul>

        <div className={styles.subLinkWrap}>
          <Link href="/privacy-policy" className={styles.subLink} onClick={closeHamburgerMenu}>
            PRIVACY POLICY
          </Link>
        </div>

        <div className={styles.bannerWrap}>
          <p className={styles.bannerHead}>運営中のサービス</p>
          <ul className={styles.banners}>
            <li className={styles.banner}>
              <a href={`${CODEHIVE_URL}`} target="_blank" rel="noopener" className={styles.bannerLink}>
                <span className={styles.bannerText}>コーディング代行サービス</span>
                <Image
                  className={styles.bannerImg}
                  src="/images/codehive-banner.png"
                  alt="CodeHive"
                  width={1081}
                  height={321}
                  sizes="200px"
                />
              </a>
            </li>
            <li className={styles.banner}>
              <a href={`${ECHIVE_URL}`} target="_blank" rel="noopener" className={styles.bannerLink}>
                <span className={styles.bannerText}>ECサイト制作サービス</span>
                <Image
                  className={styles.bannerImg}
                  src="/images/echive-banner.png"
                  alt="ECHive"
                  width={1280}
                  height={380}
                  sizes="200px"
                />
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.logo}>
          <Link href="/" onClick={closeHamburgerMenu}>
            <Image src="/images/logo-text-white.svg" width={469} height={118} alt="HIVE Logo" />
          </Link>
        </div>
        <p className={styles.catch}>
          ホームページ制作から集客まで
          <br />
          一貫してトータルサポート
        </p>

        <div className={styles.copy}>&copy; HIVE All Rights Reserved.</div>
      </div>
    </nav>
  );
}
