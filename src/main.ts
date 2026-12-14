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
