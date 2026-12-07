import styles from "./Header.module.css";
import { Link } from "react-router-dom";

function Header() {
    return (
        <header className={styles.header}>
            <div className={`${styles.header__container} container`}>
                <Link to="/" className={styles.logo}>Reze</Link>

                <div className={styles.header_navigation}>
                    <nav className={styles.nav}>
                        <Link to="/" className={styles['header__link']}>Главная</Link>
                        <Link to="/services" className={styles['header__link']}>Меню</Link>
                        <Link to="/about" className={styles['header__link']}>О нас</Link>
                    </nav>

                    <Link to="/services" className={`${styles.header__btn} btn`}>
                        Заказать
                    </Link>
                </div>

            </div>
        </header>

    );
}

export default Header;
