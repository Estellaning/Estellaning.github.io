const spread = document.querySelector('.spread');
const toggle = document.querySelector('#view-mode');
function positionReadingView() {
  const image = spread.querySelector('img');
  spread.scrollTo(image.clientWidth * Number(spread.dataset.start || 0), 0);
}
function updateMode() {
  const overview = spread.classList.contains('overview');
  toggle.textContent = overview ? 'Reading size' : 'Full spread';
  if (overview) spread.scrollTo(0, 0);
  else positionReadingView();
}
updateMode();
toggle.hidden = false;
toggle.addEventListener('click', () => {
  spread.classList.toggle('overview');
  updateMode();
});
let drag;
spread.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0 || !event.target.matches('img') || spread.classList.contains('overview')) return;
  event.preventDefault();
  spread.setPointerCapture(event.pointerId);
  drag = { x: event.clientX, y: event.clientY, left: spread.scrollLeft, top: spread.scrollTop };
  spread.classList.add('is-dragging');
});
spread.addEventListener('pointermove', event => {
  if (drag) spread.scrollTo(drag.left + drag.x - event.clientX, drag.top + drag.y - event.clientY);
});
spread.addEventListener('lostpointercapture', () => {
  drag = null;
  spread.classList.remove('is-dragging');
});
