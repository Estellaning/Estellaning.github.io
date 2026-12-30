(() => {
  const board = document.querySelector('.board');
  const viewport = document.querySelector('.lightbox-scroll');
  const image = viewport.querySelector('img');
  const slider = document.querySelector('#zoom-range');
  const dialog = document.querySelector('#lightbox');

  // Keep the wide board navigable even when the full image is still loading.
  image.width = 12288;
  image.height = 3291;
  document.querySelector('.enlarge').addEventListener('click', () => board.click());
  board.addEventListener('click', () => {
    document.querySelector('#board-label').textContent = 'Houlang / Project Portfolio';
  });
  image.addEventListener('error', () => {
    if (!dialog.open || image.getAttribute('src') !== board.dataset.full) return;
    image.src = board.querySelector('img').src;
    help.textContent = 'Preview only. Reopen the portfolio to retry the full image.';
  });

  // The five panels occupy slightly different widths on the original sheet.
  // Keep the shared viewer in charge of fitting, panning and subsequent zoom.
  document.querySelectorAll('.chapters button').forEach(button => {
    button.addEventListener('click', () => {
      const fitted = Math.min(viewport.clientWidth, viewport.clientHeight * (12288 / 3291));
      const zoom = Number(button.dataset.zoom || 505);
      slider.value = String(Math.round(zoom * viewport.clientWidth / fitted));
      slider.dispatchEvent(new Event('input'));
      const center = Number(button.dataset.center) * image.getBoundingClientRect().width;
      viewport.scrollTo(center - viewport.clientWidth / 2, 0);
    });
  });

  const help = dialog.querySelector('.lightbox-help');
  const instructions = matchMedia('(pointer: coarse)').matches
    ? 'Tap a section to zoom in · Swipe to move'
    : help.textContent;
  board.addEventListener('click', () => { help.textContent = instructions; });
})();
