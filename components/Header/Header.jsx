import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";

export default function Header({ variant = "large", children }) {
  return (
    <header className={`${styles.header} ${styles[variant]}`}>
      <Image className={styles.background} src="/images/header.png" alt="" loading="eager" sizes="100vw" fill />
      <Link className={styles.logo} href="/">
        <Image src="/images/logo.png" alt="Les petits plats" width={207} height={25} />
      </Link>
      {children}
    </header>
  );
}
