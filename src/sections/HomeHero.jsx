
import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './HomeHero.jsx';
import Button from '../components/ui/Button.jsx';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';

const HomeHero = () => {
const navigate = useNavigate();

return (
<section className={styles.hero}>
<div className="container">
<div className={styles.grid}>
<div className={styles.content}>
<h1 className={styles.title}>OWN YOUR PRESENCE.</h1>
<p className={styles.subtitle}>
Premium streetwear built for the modern individual. Less noise. More presence.
</p>
<div className={styles.actions}>
<Button onClick={() => navigate('/shop')}>Shop Collection</Button>
<Button variant="outline" onClick={() => navigate('/lookbook')}>View Lookbook</Button>
</div>
</div>
<div className={styles.imageArea}>
<ImagePlaceholder text="Hero Editorial" height="100%" />
</div>
</div>
</div>
</section>
);
};

export default HomeHero;
