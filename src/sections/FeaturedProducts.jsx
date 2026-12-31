import React from 'react';
import { Link } from 'react-router-dom';
import styles from './FeaturedProducts.module.css';
import ProductCard from '../components/product/ProductCard';
import Section from '../components/ui/Section';
import { catalog } from '../data/catalog';

const FeaturedProducts = () => {
return (
<Section>
<div className={styles.header}>
<h2 className={styles.title}>New Arrivals</h2>
<Link to="/shop" className={styles.viewAll}>View All</Link>
</div>
<div className={styles.grid}>
{catalog.map((product) => (
<ProductCard key={product.id} product={product} />
))}
</div>
</Section>
);
};

export default FeaturedProducts;

