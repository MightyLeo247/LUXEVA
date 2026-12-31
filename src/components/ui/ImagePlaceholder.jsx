import React from 'react';
import styles from './ImagePlaceholder.module.css';

const ImagePlaceholder = ({ text = "LUXEVA", height = "400px", className = "" }) => {
return (
<div className={`${styles.placeholder} ${className}`} style={{ minHeight: height }}>
<span>{text}</span>
</div>
);
};

export default ImagePlaceholder;


