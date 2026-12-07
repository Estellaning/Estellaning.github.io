// Deterrents only: discourage casual saving and copying of the work shown here.
(() => {
  const stop = (e) => e.preventDefault();
  ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach((t) => document.addEventListener(t, stop));
  document.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if ((e.metaKey || e.ctrlKey) && ['s', 'c', 'x', 'u', 'p', 'a'].includes(k)) e.preventDefault();
  });
  const style = document.createElement('style');
  style.textContent = 'body { -webkit-touch-callout: none; } img, video { -webkit-user-drag: none; user-select: none; }';
  document.head.append(style);
  function protectMedia(element) {
    element.draggable = false;
    if (element.matches('video, audio')) element.controlsList?.add('nodownload');
  }
  const media = 'img, video, audio';
  document.querySelectorAll(media).forEach(protectMedia);
  new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (node.matches(media)) protectMedia(node);
        node.querySelectorAll(media).forEach(protectMedia);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
})();
