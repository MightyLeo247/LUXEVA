import React from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';
import { formatCurrency } from '../../utils/formatters';
import ImagePlaceholder from '../ui/ImagePlaceholder';

const ProductCard = ({ product }) => {
return (
<Link to={`/product/${product.id}`} className={styles.card}>
<div className={styles.imageWrapper}>
<ImagePlaceholder text="Product Image" height="100%" />
</div>
<div className={styles.details}>
<h3 className={styles.name}>{product.name}</h3>
<span className={styles.price}>{formatCurrency(product.price)}</span>
</div>
</Link>
);
};

export default ProductCard;

