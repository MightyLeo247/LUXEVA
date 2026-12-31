import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './FinalCTA.module.css';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';

const FinalCTA = () => {
const navigate = useNavigate();

return (
<Section>
<div className={styles.ctaBox}>
<h2 className={styles.title}>WEAR THE DIFFERENCE.</h2>
<Button onClick={() => navigate('/shop')}>Explore All Products</Button>
</div>
</Section>
);
};

export default FinalCTA;
