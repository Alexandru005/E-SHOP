import styles from './Footer.module.css'

function Footer(){

    return(
        <footer className={styles.footer}>
            <p className={styles.text}>&copy; {new Date().getFullYear()} E-SHOP</p>
        </footer>
    );
}

export default Footer