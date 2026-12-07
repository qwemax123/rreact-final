import styles from "./Footer.module.css";

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`${styles.footer__container} container`}>
                <h2>Reze</h2>
                <p>Политика чегототам</p>
            </div>

        </footer>
    )
}

export default Footer;