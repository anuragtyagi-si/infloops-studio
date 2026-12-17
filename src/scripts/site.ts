const root = document.documentElement;
const themeButton = document.querySelector<HTMLButtonElement>('.theme-toggle');
const updateThemeLabel = () => {
  const isDark = root.dataset.theme === 'dark';
  themeButton?.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
  themeButton?.setAttribute('title', `Switch to ${isDark ? 'light' : 'dark'} theme`);
};
updateThemeLabel();
themeButton?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('infloops-theme', root.dataset.theme); } catch { /* Preference is optional. */ }
  updateThemeLabel();
});
const themePreference = matchMedia('(prefers-color-scheme: dark)');
themePreference.addEventListener('change', event => {
  try { if (localStorage.getItem('infloops-theme')) return; } catch { /* Use system setting. */ }
  root.dataset.theme = event.matches ? 'dark' : 'light'; updateThemeLabel();
});

const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
const menu = document.querySelector<HTMLElement>('#mobile-menu');
const setMenu = (open: boolean, restore = false) => {
  menuButton?.setAttribute('aria-expanded', String(open));
  menuButton?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  const menuLabel = menuButton?.querySelector('span');
  if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
  if (menu) { menu.hidden = !open; menu.classList.toggle('is-open', open); }
  if (restore) menuButton?.focus();
};
menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') setMenu(false, true); });
document.addEventListener('click', event => { if (menuButton?.getAttribute('aria-expanded') === 'true' && event.target instanceof Node && !document.querySelector('.site-header')?.contains(event.target)) setMenu(false); });
menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
matchMedia('(min-width:700px)').addEventListener('change', event => {
  if (event.matches) {
    const active = document.activeElement;
    const wasInMenu = active instanceof HTMLAnchorElement && menu?.contains(active);
    setMenu(false);
    if (wasInMenu) document.querySelector<HTMLAnchorElement>(`.desktop-nav a[href="${active.getAttribute('href')}"]`)?.focus();
  }
});

const copyButton = document.querySelector<HTMLButtonElement>('.copy-email');
copyButton?.addEventListener('click', async () => {
  const status = document.querySelector<HTMLElement>('.copy-status');
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email || '');
    if (status) status.textContent = 'Email address copied.';
  } catch { if (status) status.textContent = 'Couldn’t copy. Please use the email link above.'; }
});

const brief = document.querySelector<HTMLFormElement>('#project-brief');
if (brief) {
  const service = brief.querySelector<HTMLSelectElement>('#service');
  const requestedService = new URLSearchParams(location.search).get('service');
  if (service && requestedService && Array.from(service.options).some(option => option.value === requestedService)) service.value = requestedService;
  brief.addEventListener('submit', event => {
    event.preventDefault();
    if (!brief.reportValidity()) return;
    const data = new FormData(brief);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const topic = String(data.get('service') || 'New project').replace(/[\r\n]/g, ' ');
    const body = `Hi Anurag,\n\nI’m ${name}.\n\nProject: ${topic}\n\n${message}\n\nContact email: ${email}`;
    const href = `mailto:si.anuragtyagi@gmail.com?subject=${encodeURIComponent(`Studio enquiry — ${topic}`)}&body=${encodeURIComponent(body)}`;
    const status = brief.querySelector<HTMLElement>('.form-status');
    if (status) {
      status.replaceChildren(document.createTextNode('Your email draft is ready. Nothing has been sent by this site. If your mail app doesn’t open, use the link below or email si.anuragtyagi@gmail.com.'));
      const retry = document.createElement('a'); retry.href = href;
      const retryLabel = document.createElement('span'); retryLabel.textContent = 'Open email draft'; retry.append(retryLabel);
      const mailIcon = brief.querySelector('button[type="submit"] svg')?.cloneNode(true); if (mailIcon) retry.append(mailIcon);
      status.append(retry);
    }
    location.href = href;
  });
}

// Optional, layered motion. All listeners and animations stop for touch/reduced motion.
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
let teardownMotion: (() => void) | undefined;
function configureMotion() {
  teardownMotion?.(); teardownMotion = undefined;
  if (!motion.matches) return;
  const orbit = document.querySelector<HTMLElement>('.cursor-orbit');
  const controllers: AbortController[] = [];
  const animations = new Map<HTMLElement, Animation>();
  let frame = 0;
  const controller = new AbortController(); controllers.push(controller);
  const signal = controller.signal;
  // Custom cursor: smooth lerp follow, expands with label over interactive elements.
  const label = orbit?.querySelector<HTMLElement>('.cursor-label');
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy, cursorFrame = 0;
  const cursorLoop = () => {
    cursorFrame = 0;
    if (!orbit || document.hidden) return;
    cx += (tx - cx) * .22; cy += (ty - cy) * .22;
    orbit.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
    if (Math.abs(tx - cx) > .1 || Math.abs(ty - cy) > .1) cursorFrame = requestAnimationFrame(cursorLoop);
  };
  document.addEventListener('pointermove', event => {
    tx = event.clientX; ty = event.clientY;
    if (!orbit) return;
    orbit.classList.add('is-active');
    document.documentElement.classList.add('has-cursor'); document.body.classList.add('has-cursor');
    const hit = event.target instanceof Element ? event.target.closest('a,button,.project-visual,.service-list>a,[data-tilt]') : null;
    const isCard = !!hit?.closest('.project-visual,.service-list>a');
    const isNav = !!hit && !isCard && !!hit.closest('header,nav,.desktop-nav,.mobile-nav,footer');
    orbit.classList.toggle('is-hover', !!hit && !isNav);
    orbit.classList.toggle('is-hover-card', isCard);
    orbit.classList.toggle('is-hover-nav', isNav);
    if (label) label.textContent = hit && !isNav ? (isCard ? 'View' : 'Open') : '';
    if (!cursorFrame) cursorFrame = requestAnimationFrame(cursorLoop);
  }, { passive: true, signal });
  document.addEventListener('pointerdown', () => orbit?.classList.add('is-down'), { passive: true, signal });
  document.addEventListener('pointerup', () => orbit?.classList.remove('is-down'), { passive: true, signal });
  document.addEventListener('pointerleave', () => { orbit?.classList.remove('is-active'); document.documentElement.classList.remove('has-cursor'); document.body.classList.remove('has-cursor'); }, { signal });
  document.addEventListener('focusin', () => orbit?.classList.remove('is-active'), { signal });
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach(element => {
    const zone = element.closest<HTMLElement>('.loop-art,.project-visual') || element;
    const animate = (transform: string) => { animations.get(element)?.cancel(); animations.set(element, element.animate({ transform }, { duration: 400, fill: 'forwards', easing: 'ease-out' })); };
    zone.addEventListener('pointermove', event => {
      const rect = zone.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      animate(`perspective(1100px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translate(${x * 4}px,${y * 4}px)`);
    }, { passive: true, signal });
    zone.addEventListener('pointerleave', () => animate('perspective(1100px) rotateX(0) rotateY(0) translate(0,0)'), { signal });
  });
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach(scene => {
    const grid = scene.querySelector<HTMLElement>('.art-grid');
    if (!grid) return;
    const move = (x: number, y: number) => {
      animations.get(grid)?.cancel();
      animations.set(grid, grid.animate({ transform: `translate(${x}px,${y}px) scale(1.08)` }, { duration: 500, fill: 'forwards', easing: 'ease-out' }));
    };
    scene.addEventListener('pointermove', event => {
      const rect = scene.getBoundingClientRect();
      move(-(event.clientX - rect.left - rect.width / 2) / rect.width * 28, -(event.clientY - rect.top - rect.height / 2) / rect.height * 28);
    }, { passive: true, signal });
    scene.addEventListener('pointerleave', () => move(0, 0), { signal });
  });
  const scrollScenes = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  let scrollFrame = 0;
  const updateParallax = () => {
    scrollFrame = 0;
    scrollScenes.forEach(scene => {
      const layer = scene.querySelector<HTMLElement>('.parallax-layer');
      if (!layer) return;
      const rect = scene.getBoundingClientRect();
      const offset = Math.max(-18, Math.min(18, (innerHeight / 2 - rect.top - rect.height / 2) * .045));
      animations.get(layer)?.cancel();
      animations.set(layer, layer.animate({ transform: `translateY(${offset}px)` }, { duration: 0, fill: 'forwards' }));
    });
  };
  const scheduleParallax = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateParallax); };
  addEventListener('scroll', scheduleParallax, { passive: true, signal });
  addEventListener('resize', scheduleParallax, { passive: true, signal });
  updateParallax();
  teardownMotion = () => { controllers.forEach(item => item.abort()); animations.forEach(item => item.cancel()); if (frame) cancelAnimationFrame(frame); if (scrollFrame) cancelAnimationFrame(scrollFrame); orbit?.getAnimations().forEach(animation => animation.cancel()); orbit?.classList.remove('is-active','is-hover','is-hover-card','is-hover-nav','is-down'); document.documentElement.classList.remove('has-cursor'); document.body.classList.remove('has-cursor'); };
}
configureMotion(); motion.addEventListener('change', configureMotion);
