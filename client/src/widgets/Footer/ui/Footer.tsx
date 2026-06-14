import styles from "./footer.module.css"

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <img src="/favicon.svg" alt="KinoPlay" className={styles.logoIcon} />
                    KinoPlay
                </div>

                <div className={styles.contacts}>
                    <a className={styles.contactLink} href="tel:+79277777777">+7 (927) 777 77 77</a>
                    <a className={styles.contactLink} href="mailto:kinoprosto@mail.ru">kinoprosto@mail.ru</a>
                </div>
            </div>
        </footer>
    );
}
