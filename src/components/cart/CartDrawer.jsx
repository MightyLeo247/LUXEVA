import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatCurrency, formatWhatsAppMessage } from '../../utils/formatters';
import { BRAND } from '../../config/constants';
import Button from '../ui/Button';
import styles from './CartDrawer.module.css';

const CartDrawer = () => {
const { state, dispatch } = useCart();
const navigate = useNavigate();
const [checkoutError, setCheckoutError] = useState('');

const subtotal = state.items.reduce((total, item) => total + (item.price * item.quantity), 0);

const closeCart = () => {
setCheckoutError('');
dispatch({ type: 'CLOSE_CART' });
};

// Accessibility & UX: Lock body scroll and handle Escape key
useEffect(() => {
const handleKeyDown = (e) => {
if (e.key === 'Escape' && state.isOpen) closeCart();
};

if (state.isOpen) {
document.body.classList.add('no-scroll');
window.addEventListener('keydown', handleKeyDown);
} else {
document.body.classList.remove('no-scroll');
}

return () => {
document.body.classList.remove('no-scroll');
window.removeEventListener('keydown', handleKeyDown);
};
}, [state.isOpen]);

const updateQuantity = (item, newQuantity) => {
if (newQuantity < 1) return;
dispatch({ type: 'UPDATE_QUANTITY', payload: { item, quantity: newQuantity } });
};

const removeItem = (item) => {
dispatch({ type: 'REMOVE_ITEM', payload: item });
};

const handleCheckout = () => {
if (state.items.length === 0) return;
if (!BRAND.whatsappNumber) {
setCheckoutError('Online ordering is temporarily disabled. Please check back later.');
return;
}
const orderUrl = formatWhatsAppMessage(state.items, subtotal, BRAND.whatsappNumber);
window.open(orderUrl, '_blank', 'noopener,noreferrer');
};

return (
<>
<div className={`${styles.overlay} ${state.isOpen ? styles.open : ''}`} onClick={closeCart} aria-hidden="true" />
<div className={`${styles.drawer} ${state.isOpen ? styles.open : ''}`} role="dialog" aria-modal="true" aria-label="Shopping Cart">
{/* ... (Existing drawer JSX inside return remains exactly the same) ... */}
<div className={styles.header}>
<h2 className={styles.title}>YOUR BAG</h2>
<button className={styles.closeBtn} onClick={closeCart} aria-label="Close cart">Close</button>
</div>

<div className={styles.itemsList}>
{state.items.length === 0 ? (
<div className={styles.emptyState}>
<p>Your bag is empty.</p>
<Button variant="outline" onClick={() => { closeCart(); navigate('/shop'); }}>
Keep Shopping
</Button>
</div>
) : (
state.items.map((item, index) => (
<div key={`${item.id}-${item.selectedSize}-${item.selectedColor}-${index}`} className={styles.cartItem}>
<div className={styles.itemInfo}>
<span className={styles.itemName}>{item.name}</span>
<span className={styles.itemMeta}>Size: {item.selectedSize} | Color: {item.selectedColor}</span>
<span className={styles.itemPrice}>{formatCurrency(item.price)}</span>

<div className={styles.controls}>
<div className={styles.qtyWrapper}>
<button className={styles.qtyBtn} onClick={() => updateQuantity(item, item.quantity - 1)} disabled={item.quantity <= 1} aria-label="Decrease quantity">-</button>
<span className={styles.qtyValue}>{item.quantity}</span>
<button className={styles.qtyBtn} onClick={() => updateQuantity(item, item.quantity + 1)} aria-label="Increase quantity">+</button>
</div>
<button className={styles.removeBtn} onClick={() => removeItem(item)}>Remove</button>
</div>
</div>
</div>
))
)}
</div>

{state.items.length > 0 && (
<div className={styles.footer}>
<div className={styles.summaryLine}>
<span className={styles.subtotalLabel}>Subtotal</span>
<span>{formatCurrency(subtotal)}</span>
</div>
<Button className={styles.checkoutBtn} onClick={handleCheckout}>Order via WhatsApp</Button>
{checkoutError && <p className={styles.errorText}>{checkoutError}</p>}
<p style={{ color: 'var(--color-soft-grey)', fontSize: '0.75rem', textAlign: 'center', marginTop: '0.75rem' }}>
Shipping and payment instructions will be confirmed via WhatsApp.
</p>
</div>
)}
</div>
</>
);
};

export default CartDrawer;

