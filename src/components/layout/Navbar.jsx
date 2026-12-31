import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Navbar.module.css';
import { useEffect } from 'react';

const Navbar = () => {
const [isMenuOpen, setIsMenuOpen] = useState(false);
const { state, dispatch } = useCart();

const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
const closeMenu = () => setIsMenuOpen(false);

useEffect(() => {
const handleKeyDown = (e) => {
if (e.key === 'Escape' && isMenuOpen) closeMenu();
};

if (isMenuOpen) {
document.body.classList.add('no-scroll');
window.addEventListener('keydown', handleKeyDown);
} else {
document.body.classList.remove('no-scroll');
}

return () => {
document.body.classList.remove('no-scroll');
window.removeEventListener('keydown', handleKeyDown);
};
}, [isMenuOpen]);

const getLinkClass = ({ isActive }) => {
return isActive ? `${styles.link} ${styles.activeLink}` : styles.link;
};

// Derive total quantity of items in the cart
const cartItemCount = state.items.reduce((total, item) => total + item.quantity, 0);

return (
<header className={styles.navbar}>
<div className={`container ${styles.navContainer}`}>

<Link to="/" className={styles.logo} onClick={closeMenu}>
LUXEVA
</Link>

<nav
className={`${styles.navLinks} ${isMenuOpen ? styles.isOpen : ''}`}
aria-label="Main navigation"
>
<NavLink to="/" className={getLinkClass} onClick={closeMenu}>Home</NavLink>
<NavLink to="/shop" className={getLinkClass} onClick={closeMenu}>Shop</NavLink>
<NavLink to="/lookbook" className={getLinkClass} onClick={closeMenu}>Lookbook</NavLink>
<NavLink to="/about" className={getLinkClass} onClick={closeMenu}>About</NavLink>
<NavLink to="/contact" className={getLinkClass} onClick={closeMenu}>Contact</NavLink>
</nav>

<div className={styles.actions}>
<button
className={styles.link}
onClick={() => { dispatch({ type: 'TOGGLE_CART' }); closeMenu(); }}
style={{ fontWeight: 600, color: 'var(--color-white)' }}
>
BAG ({cartItemCount})
</button>

<button
className={styles.menuToggle}
onClick={toggleMenu}
aria-expanded={isMenuOpen}
aria-label="Toggle navigation menu"
>
{isMenuOpen ? 'CLOSE' : 'MENU'}
</button>
</div>

</div>
</header>
);
};

export default Navbar;


