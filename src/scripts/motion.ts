import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header = document.querySelector<HTMLElement>('.header');
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');

let lenis: Lenis | null = null;

/* ---------- Header y menú móvil (funcionan siempre) ---------- */
const onScrollHeader = () => header?.classList.toggle('scrolled', window.scrollY > 24);
onScrollHeader();
window.addEventListener('scroll', onScrollHeader, { passive: true });

function setMenu(open: boolean) {
  root.classList.toggle('menu-open', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
  menuBtn?.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  if (open) lenis?.stop();
  else lenis?.start();
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn?.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

/* ---------- Botón volver arriba ---------- */
const topBtn = document.querySelector<HTMLButtonElement>('.arriba');
const onScrollTop = () => topBtn?.classList.toggle('visible', window.scrollY > 700);
onScrollTop();
window.addEventListener('scroll', onScrollTop, { passive: true });
topBtn?.addEventListener('click', () => {
  if (lenis) lenis.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  history.replaceState(null, '', location.pathname);
});

/* ---------- Anclas ---------- */
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector<HTMLElement>(id);
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    if (lenis) lenis.scrollTo(target, { offset: -60, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', id);
  });
});

/* ---------- Movimiento ---------- */
function initMotion() {
  gsap.registerPlugin(ScrollTrigger);

  lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Progreso: dos líneas paralelas, la segunda con un poco de retraso
  const [p1, p2] = Array.from(document.querySelectorAll('.progreso span'));
  if (p1 && p2) {
    gsap.to(p1, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0 } });
    gsap.to(p2, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1.2 } });
  }

  // Hero
  const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero]');
  const paths = gsap.utils.toArray<SVGPathElement>('.hero-lineas path');
  gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.to(paths, { strokeDashoffset: 0, duration: 2.2, stagger: 0.18, ease: 'power2.inOut' }, 0).to(
    heroItems,
    { opacity: 1, y: 0, duration: 1.1, stagger: 0.16 },
    0.35,
  );

  gsap.to('.hero .wrap', {
    yPercent: 14,
    opacity: 0.2,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('.hero-lineas', {
    yPercent: -12,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  // Revelado al scroll. Se evalúa en cada scroll (y al cargar) en vez de depender de
  // disparadores: así, si la persona recarga a mitad de página o salta al final
  // (tecla Fin), todo lo que ya quedó atrás se muestra igual.
  const HIDDEN = 'polygon(0 0, 0 0, 0 100%, 0 100%)';
  const SHOWN = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
  const textos = new Set(gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-hero])'));
  const fotos = new Set(gsap.utils.toArray<HTMLElement>('.foto'));
  gsap.set([...fotos], { clipPath: HIDDEN });

  const barrer = () => {
    const vh = window.innerHeight;
    // Lo que ya quedó por encima de la pantalla se muestra al instante; lo visible, con animación.
    const pendientes = [...textos].filter((el) => el.getBoundingClientRect().top < vh * 0.88);
    if (pendientes.length) {
      pendientes.forEach((el) => textos.delete(el));
      const atras = pendientes.filter((el) => el.getBoundingClientRect().bottom < 0);
      const vistos = pendientes.filter((el) => !atras.includes(el));
      if (atras.length) gsap.set(atras, { opacity: 1, y: 0 });
      if (vistos.length)
        gsap.to(vistos, { opacity: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.12, overwrite: 'auto' });
    }
    const fPend = [...fotos].filter((el) => el.getBoundingClientRect().top < vh * 0.9);
    if (fPend.length) {
      fPend.forEach((el) => fotos.delete(el));
      const atras = fPend.filter((el) => el.getBoundingClientRect().bottom < 0);
      const vistas = fPend.filter((el) => !atras.includes(el));
      if (atras.length) gsap.set(atras, { clipPath: SHOWN });
      if (vistas.length)
        gsap.to(vistas, { clipPath: SHOWN, duration: 1.3, ease: 'power3.inOut', stagger: 0.1, overwrite: 'auto' });
    }
  };
  window.addEventListener('scroll', barrer, { passive: true });
  window.addEventListener('resize', barrer);
  window.addEventListener('load', barrer);
  barrer();

  // Servicios: se ilumina el sector que está al centro
  gsap.utils.toArray<HTMLElement>('.sector').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 68%',
      end: 'bottom 40%',
      toggleClass: { targets: el, className: 'activo' },
    });
  });

  // Parallax (solo pantallas amplias, para cuidar el rendimiento en móviles)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    gsap.utils.toArray<HTMLElement>('.marco img').forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });
    gsap.utils.toArray<HTMLElement>('.foto').forEach((f, i) => {
      gsap.to(f, {
        yPercent: i % 2 ? -4 : 3,
        ease: 'none',
        scrollTrigger: { trigger: '.galeria', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  });
}

if (!reduced) {
  try {
    initMotion();
    window.addEventListener('load', () => ScrollTrigger.refresh());
  } catch (err) {
    // Si algo falla, el contenido nunca debe quedar oculto
    console.error('Motion deshabilitado por error:', err);
    root.classList.remove('motion');
  }
}
