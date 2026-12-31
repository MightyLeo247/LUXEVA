import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { catalog } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import styles from './ProductDetail.module.css';
import { useTitle } from '../hooks/useTitle';

const ProductDetail = () => {
const { id } = useParams();
const navigate = useNavigate();
const { dispatch } = useCart();


const product = catalog.find(p => p.id === id);
useTitle(product ? product.name : 'Product Not Found');

const [selectedSize, setSelectedSize] = useState('');
const [selectedColor, setSelectedColor] = useState('');
const [quantity, setQuantity] = useState(1);
const [error, setError] = useState('');
const [success, setSuccess] = useState(false);


useEffect(() => {
if (product) {
setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : '');
setSelectedColor(product.colors.length === 1 ? product.colors[0] : '');
setQuantity(1);
setError('');
setSuccess(false);
}
}, [product]);

// Handle missing product
if (!product) {
return (
<Section className={styles.notFound}>
<h1>Product Not Found</h1>
<p>The item you are looking for does not exist or has been removed.</p>
<Button onClick={() => navigate('/shop')}>Back to Shop</Button>
</Section>
);
}

const handleQuantity = (type) => {
if (type === 'dec' && quantity > 1) setQuantity(prev => prev - 1);
if (type === 'inc') setQuantity(prev => prev + 1);
};

const handleAddToCart = () => {
// Validation
if (!selectedSize) {
setError('Please select a size.');
return;
}
if (!selectedColor) {
setError('Please select a color.');
return;
}

setError('');

// Dispatch to Cart
dispatch({
type: 'ADD_ITEM',
payload: {
id: product.id,
name: product.name,
price: product.price,
selectedSize,
selectedColor,
quantity,
image: product.image 
}
});

// Show success feedback
setSuccess(true);
setTimeout(() => setSuccess(false), 3000);
};

return (
<Section>
<div className={styles.grid}>


<div className={styles.imageCol}>
<ImagePlaceholder text={product.name} height="100%" />
</div>


<div className={styles.detailsCol}>

<div className={styles.header}>
<h1 className={styles.title}>{product.name}</h1>
<span className={styles.price}>{formatCurrency(product.price)}</span>
</div>

<p className={styles.description}>{product.description}</p>
<p style={{ fontStyle: 'italic', color: 'var(--color-soft-grey)', fontSize: '0.875rem' }}>{product.tagline}</p>


<div className={styles.optionGroup}>
<div className={styles.optionLabel}>
Color: <span>{selectedColor || 'Select'}</span>
</div>
<div className={styles.optionButtons}>
{product.colors.map(color => (
<button
key={color}
className={`${styles.optBtn} ${selectedColor === color ? styles.active : ''}`}
onClick={() => { setSelectedColor(color); setError(''); }}
aria-pressed={selectedColor === color}
>
{color}
</button>
))}
</div>
</div>


<div className={styles.optionGroup}>
<div className={styles.optionLabel}>
Size: <span>{selectedSize || 'Select'}</span>
</div>
<div className={styles.optionButtons}>
{product.sizes.map(size => (
<button
key={size}
className={`${styles.optBtn} ${selectedSize === size ? styles.active : ''}`}
onClick={() => { setSelectedSize(size); setError(''); }}
aria-pressed={selectedSize === size}
>
{size}
</button>
))}
</div>
</div>


<div className={styles.optionGroup}>
<div className={styles.optionLabel}>Quantity</div>
<div className={styles.quantityControl}>
<button className={styles.qtyBtn} onClick={() => handleQuantity('dec')} aria-label="Decrease quantity">-</button>
<span className={styles.qtyValue}>{quantity}</span>
<button className={styles.qtyBtn} onClick={() => handleQuantity('inc')} aria-label="Increase quantity">+</button>
</div>
</div>

{/* Actions & Feedback */}
<div className={styles.actions}>
{error && <span className={styles.errorText}>{error}</span>}
{success && <div className={styles.successMsg}>Added to your bag</div>}

<Button onClick={handleAddToCart} variant="primary" className={styles.addToCartBtn}>
Add to Bag - {formatCurrency(product.price * quantity)}
</Button>
</div>

</div>
</div>
</Section>
);
};

export default ProductDetail;
