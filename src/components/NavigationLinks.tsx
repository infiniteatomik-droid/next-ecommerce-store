'use client';

import styles from './Navigation.module.css';
import { usePathname } from "next/navigation";
import Link from 'next/link';

export default function NavigationLinksPage() {
    const checkingAddress = usePathname();
    return(
        <nav className={styles.nav}>
            <Link href="/"
            className={ checkingAddress === '/' ? styles.active : styles.link}>Главная</Link> 
            <Link href="/cart" 
             className={ checkingAddress === '/cart' ? styles.active : styles.link}>Корзина</Link>
            <Link href="/catalog"
            className={ checkingAddress === '/catalog' ? styles.active : styles.link}>Каталог</Link>
        </nav>
    )
}