import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

export const initGallery = () => GLightbox({ selector: '.glightbox', touchNavigation: true, loop: true });
