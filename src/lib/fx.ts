// Small visual effects used across the store (fly-to-cart, reduced-motion check).
export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function flyToCart(img: HTMLImageElement | null) {
  const cart = document.getElementById('cart-icon');
  if (!img || !cart || prefersReducedMotion()) return;
  const a = img.getBoundingClientRect();
  const b = cart.getBoundingClientRect();
  const ghost = img.cloneNode() as HTMLImageElement;
  Object.assign(ghost.style, { position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, zIndex: '100', pointerEvents: 'none', objectFit: 'contain', borderRadius: '14px', background: '#fff', boxShadow: '0 12px 30px rgba(11,31,42,.25)' });
  document.body.appendChild(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = ghost.animate(
    [ { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 80}px) scale(.55)`, opacity: 0.9, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.06)`, opacity: 0.3 } ],
    { duration: 800, easing: 'cubic-bezier(.45,0,.25,1)' });
  anim.onfinish = () => ghost.remove();
}
