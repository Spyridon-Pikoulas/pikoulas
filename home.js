// The cat on the iPhone panel's shelf: it goes for the vase once when it comes into view, and again on every press.
(() => {
  const shelf = document.querySelector('.shelf');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return shelf.classList.add('done');
  let busy = false;
  const go = () => {
    if (busy) return;
    busy = true;
    shelf.classList.remove('done');
    shelf.classList.add('going');
    setTimeout(() => { shelf.classList.replace('going', 'done'); busy = false; }, 1500);
  };
  shelf.addEventListener('click', () => {
    if (!shelf.classList.contains('done')) return go();
    shelf.classList.remove('done');
    setTimeout(go, 450);
  });
  new IntersectionObserver((seen, watch) => {
    if (!seen[0].isIntersecting) return;
    watch.disconnect();
    setTimeout(go, 900);
  }, {threshold: .9}).observe(shelf);
})();
