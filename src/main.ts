import '@fontsource-variable/red-rose';
import '@fontsource-variable/figtree';
import '@fontsource-variable/orbitron';
import '@fontsource/almarai/latin-400.css';
import '@fontsource/almarai/latin-700.css';
import '@fontsource/klee-one/latin-600.css';
import '@fontsource/delius-unicase/latin-700.css';

import './style/style.scss';

init();

function init() {
  const filedRef = document.getElementById('field');
  if (filedRef) {
    filedRef.addEventListener('click', (e) => {
      const card = (e.target as HTMLElement).closest('.card') as HTMLButtonElement;
      if (card) {
        card.classList.toggle('is-flipped');
      }
    });
  }
}
