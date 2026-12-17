// Photo gallery lightbox: opens a full-size photo, with previous/next and keyboard support.
(function () {
  const buttons = Array.from(document.querySelectorAll('[data-lightbox]'));
  const box = document.getElementById('lightbox');
  if (!buttons.length || !box || typeof box.showModal !== 'function') return;

  const img = box.querySelector('img');
  const caption = box.querySelector('p');
  let index = 0;

  function show(i) {
    index = (i + buttons.length) % buttons.length;
    const b = buttons[index];
    const thumb = b.querySelector('img');
    img.src = b.dataset.full;
    img.alt = thumb.alt;
    caption.textContent = (b.dataset.caption || thumb.alt) + '  ·  ' + (index + 1) + ' / ' + buttons.length;
  }

  buttons.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); }));
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  box.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', (e) => { if (e.target === box || e.target.classList.contains('lightbox-inner')) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  box.addEventListener('close', () => buttons[index].focus());
})();
