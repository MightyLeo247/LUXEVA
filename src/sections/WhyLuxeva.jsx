import React from 'react';
import styles from './WhyLuxeva.module.css';
import Section from '../components/ui/Section';

const WhyLuxeva = () => {
return (
<Section>
<div className={styles.header}>
<h2 className={styles.title}>The Standard</h2>
<p className={styles.subtitle}>What defines our garments</p>
</div>
<div className={styles.grid}>
<article className={styles.pillar}>
<span className={styles.number}>01</span>
<h3 className={styles.pillarTitle}>Premium Construction</h3>
<p className={styles.pillarText}>Heavyweight fabrics and precise stitching designed to hold their shape and stand the test of time.</p>
</article>
<article className={styles.pillar}>
<span className={styles.number}>02</span>
<h3 className={styles.pillarTitle}>Modern Silhouettes</h3>
<p className={styles.pillarText}>Oversized, relaxed, and strictly tailored for the contemporary streetwear aesthetic.</p>
</article>
<article className={styles.pillar}>
<span className={styles.number}>03</span>
<h3 className={styles.pillarTitle}>Quiet Confidence</h3>
<p className={styles.pillarText}>Minimal branding. Maximum impact. Letting the quality of the garment speak for itself.</p>
</article>
</div>
</Section>
);
};

export default WhyLuxeva;
