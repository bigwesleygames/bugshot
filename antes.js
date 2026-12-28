/* Antes de desenhar a página: decide se ela é filme ou página ilustrada, para não piscar uma e virar a outra. */
(function () {
  var q = new URLSearchParams(location.search), m = null;
  try { m = localStorage.getItem('movimento'); } catch (e) { /* sem memória */ }
  var quer = q.has('cena') || q.has('p') || (m ? m === 'sim' : !matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (quer) { try { quer = !!document.createElement('canvas').getContext('webgl2'); } catch (e) { quer = false; } }
  if (quer) document.documentElement.classList.add('filme', 'espera');
})();
