// Apenas feedback de clique
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      console.log(`✨ ${link.getAttribute('data-text')} selecionado`);
    });
  });
});