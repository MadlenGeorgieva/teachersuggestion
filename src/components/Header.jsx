import { Link } from "react-router-dom";
import styles from './header.module.css'

export default function Header(){
    return(
        <header className={styles.header}>
            <nav className={styles.nav}>
                <Link to="/">Home</Link>
                <Link to="/pageOne">Dove Cameron</Link>
                <Link to="/pageTwo">Damiano David</Link>
            </nav>
        </header>
    )
}