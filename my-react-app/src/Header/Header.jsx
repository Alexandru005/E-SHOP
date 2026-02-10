import styles from './Header.module.css'
import Logo from '../assets/logo.png'
import { Link } from 'react-router-dom'

function Header(){

    return(
        <header className={styles["menu-bar"]}>
            <Link className={styles.link} to="/">
                <img className={styles.logo} alt="logo" src={Logo}></img>
            </Link>
            <input type="search" className={styles["search-bar"]} placeholder='🔎 Search your product...'/>
            <ul className={styles["menu-options"]}>
                <li className={styles.option}>
                    <Link className={styles.link} to="/account">Account</Link>
                </li>
                <li className={styles.option}>
                    <Link className={styles.link} to="/favorites">Favorites</Link>
                </li>
                <li className={styles.option}>
                    <Link className={styles.link} to="/cart">Cart</Link>
                </li>
            </ul>
        </header>
    );
}

export default Header