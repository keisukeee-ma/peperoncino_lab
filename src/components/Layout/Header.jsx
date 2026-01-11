import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import classes from './Header.module.css';
import logo from '../../assets/logo.png';
import clsx from 'clsx';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className={classes.header}>
            <div className={`container ${classes.container}`}>
                <Link to="/" className={classes.logo} onClick={closeMenu}>
                    <img src={logo} alt="ペペロンチーノ研究所 Logo" className={classes.logoImage} />
                    <span className="sr-only">ペペロンチーノ研究所</span>
                </Link>

                <button className={classes.menuButton} onClick={toggleMenu} aria-label="Toggle Menu">
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <nav className={clsx(classes.nav, isMenuOpen && classes.navOpen)}>
                    <ul className={classes.navList}>
                        <li><Link to="/" onClick={closeMenu}>HOME</Link></li>
                        <li><Link to="/restaurants" onClick={closeMenu}>RESTAURANTS</Link></li>
                        <li><Link to="/map" onClick={closeMenu}>MAP</Link></li>
                        <li><Link to="/profile" onClick={closeMenu}>PROFILE</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
