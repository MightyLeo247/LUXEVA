import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, variant = 'primary', onClick, className = '', type = 'button', disabled = false }) => {
const variantClass = styles[variant] || styles.primary;

return (
<button
type={type}
className={`${styles.btn} ${variantClass} ${className}`}
onClick={onClick}
disabled={disabled}
>
{children}
</button>
);
};

export default Button;