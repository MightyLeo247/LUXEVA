import React from 'react';
import Section from '../components/ui/Section';
import { useTitle } from '../hooks/useTitle';

const About = () => {
useTitle('About');

return (
<Section>
<div style={{ textAlign: 'center', padding: '4rem 0' }}>
<h1>ABOUT LUXEVA</h1>
<p style={{ color: 'var(--color-soft-grey)', marginTop: '1rem' }}>
Brand story coming soon.
</p>
</div>
</Section>
);
};

export default About;
