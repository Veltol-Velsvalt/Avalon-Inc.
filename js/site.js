// MENU MOBILE — abre e fecha a navegação em telas pequenas.
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

if (menuButton && menu) {
    menu.classList.add('is-closed');

    function closeMenu() {
        menu.classList.add('is-closed');
        menuButton.setAttribute('aria-expanded', 'false');
    }

    menuButton.addEventListener('click', () => {
        const isClosed = menu.classList.toggle('is-closed');
        menuButton.setAttribute('aria-expanded', String(!isClosed));
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// BRILHO DO FUNDO — acompanha o mouse sem interferir nos cliques.
// Em telas de toque ou com movimento reduzido, o brilho permanece estático.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let glowFrame = 0;

window.addEventListener('pointermove', event => {
    if (motionPreference.matches || event.pointerType !== 'mouse') return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(glowFrame);
    glowFrame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--glow-x', `${clientX}px`);
        document.documentElement.style.setProperty('--glow-y', `${clientY}px`);
    });
}, { passive: true });

motionPreference.addEventListener('change', () => {
    cancelAnimationFrame(glowFrame);
    document.documentElement.style.removeProperty('--glow-x');
    document.documentElement.style.removeProperty('--glow-y');
});
