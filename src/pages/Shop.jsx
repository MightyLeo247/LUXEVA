import React, { useState, useMemo } from 'react';
import Section from '../components/ui/Section';
import ProductCard from '../components/product/ProductCard';
import { catalog } from '../data/catalog';
import styles from './Shop.module.css';
import { useTitle } from '../hooks/useTitle';


const categories = ["All", "Tops", "Bottoms", "Outerwear", "Accessories"];

const Shop = () => {
    useTitle('Shop');

const [selectedCategory, setSelectedCategory] = useState("All");
const [sortOrder, setSortOrder] = useState("featured");

// Filter and sort logic
const displayedProducts = useMemo(() => {
// 1. Filter
let filtered = catalog;
if (selectedCategory !== "All") {
filtered = catalog.filter(product => product.category === selectedCategory);
}

// 2. Sort 
const sorted = [...filtered];
if (sortOrder === "price-asc") {
sorted.sort((a, b) => a.price - b.price);
} else if (sortOrder === "price-desc") {
sorted.sort((a, b) => b.price - a.price);
}
// 'featured' leaves the array in default catalog order

return sorted;
}, [selectedCategory, sortOrder]);

return (
<Section>
<div className={styles.shopHeader}>
<h1 className={styles.title}>THE COLLECTION</h1>
<p className={styles.intro}>
Premium streetwear foundations built for the modern individual. Uncompromising quality and considered silhouettes.
</p>
<span className={styles.meta}>{displayedProducts.length} PRODUCTS</span>
</div>

<div className={styles.controls}>
<div className={styles.filters} aria-label="Category Filters">
{categories.map((cat) => (
<button
key={cat}
className={`${styles.filterBtn} ${selectedCategory === cat ? styles.active : ''}`}
onClick={() => setSelectedCategory(cat)}
aria-pressed={selectedCategory === cat}
>
{cat}
</button>
))}
</div>

<select
className={styles.sortSelect}
value={sortOrder}
onChange={(e) => setSortOrder(e.target.value)}
aria-label="Sort Products"
>
<option value="featured">Sort by: Featured</option>
<option value="price-asc">Price: Low to High</option>
<option value="price-desc">Price: High to Low</option>
</select>
</div>

{displayedProducts.length > 0 ? (
<div className={styles.grid}>
{displayedProducts.map(product => (
<ProductCard key={product.id} product={product} />
))}
</div>
) : (
<div className={styles.noResults}>
<p>No products found in this category.</p>
</div>
)}
</Section>
);
};

export default Shop;

