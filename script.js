const container = document.querySelector('.slides-container');

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    container.scrollBy({ left: window.innerWidth, behavior: 'smooth' });
  } else if (e.key === 'ArrowLeft') {
    container.scrollBy({ left: -window.innerWidth, behavior: 'smooth' });
  }
});