export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length > 0) {
    block.classList.add('hero-reversed');
    rows.forEach((row) => {
      [...row.children].forEach((col) => {
        if (col.querySelector('picture')) {
          col.classList.add('hero-reversed-image');
        } else {
          col.classList.add('hero-reversed-content');
        }
      });
    });
  }
}
