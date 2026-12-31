import { useEffect } from 'react';

export const useTitle = (title) => {
useEffect(() => {
document.title = title ? `${title} | LUXEVA` : 'LUXEVA | Premium Streetwear';
}, [title]);
};