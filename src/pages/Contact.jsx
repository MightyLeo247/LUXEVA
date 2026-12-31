import React from 'react';
import Section from '../components/ui/Section';
import { useTitle } from '../hooks/useTitle';

const Contact = () => {
useTitle('Contact');

return (
<Section>
<div style={{ textAlign: 'center', padding: '4rem 0' }}>
<h1>CONTACT</h1>
<p style={{ color: 'var(--color-soft-grey)', marginTop: '1rem' }}>
Contact details and enquiries coming soon.
</p>
</div>
</Section>
);
};

export default Contact;

