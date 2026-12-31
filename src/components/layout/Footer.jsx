import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
const currentYear = new Date().getFullYear();

return (
<footer className={styles.footer}>
<div className="container">
<div className={styles.grid}>

<div className={styles.brandInfo}>
<h2>LUXEVA</h2>
<p>Premium Streetwear. Modern You.</p>
<p style={{ marginTop: '1rem' }}>NOT MADE TO BLEND IN.</p>
</div>

<div className={styles.navGroup}>
<h3>Shop</h3>
<ul>
<li><Link to="/shop">All Products</Link></li>
<li><Link to="/lookbook">Lookbook</Link></li>
</ul>
</div>

<div className={styles.navGroup}>
<h3>Brand</h3>
<ul>
<li><Link to="/about">About Us</Link></li>
<li><Link to="/contact">Contact</Link></li>
</ul>
</div>

</div>

<div className={styles.bottomBar}>
<p>&copy; {currentYear} LUXEVA. Built By MightyLeo.</p>
</div>
</div>
</footer>
);
};

export default Footer;
