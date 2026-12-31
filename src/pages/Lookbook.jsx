import React from 'react';
import Section from '../components/ui/Section';
import { useTitle } from '../hooks/useTitle';

const Lookbook = () => {
useTitle('Lookbook');

return (
<Section>
<div style={{ textAlign: 'center', padding: '4rem 0' }}>
<h1>LOOKBOOK</h1>
<p style={{ color: 'var(--color-soft-grey)', marginTop: '1rem' }}>
Editorial campaign imagery coming soon.
</p>
</div>
</Section>
);
};

export default Lookbook;