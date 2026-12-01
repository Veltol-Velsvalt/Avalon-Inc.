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

// FUNDO REATIVO — configurações que você pode editar.
const ambientSettings = {
    movement: 24,       // Deslocamento máximo em pixels, não segue o cursor diretamente.
    inertia: 0.045,     // Quanto menor, mais suave o movimento.
    particles: 64,      // Quantidade de pontos luminosos.
    particleBrightness: 0.65, // Brilho dos pontos (0 a 1).
    rippleDuration: 1300, // Duração da onda em milissegundos.
    rippleRadius: 85,   // Raio máximo da onda.
    rippleOpacity: 0.16 // Intensidade da onda.
};

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const canvas = document.createElement('canvas');
canvas.className = 'ambient-canvas';
canvas.setAttribute('aria-hidden', 'true');
// Posicionamento também no JS: evita ocupar espaço mesmo com CSS antigo em cache.
Object.assign(canvas.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', display: 'block', pointerEvents: 'none', zIndex: '-1' });
document.body.prepend(canvas);
const context = canvas.getContext('2d');

let width = 0, height = 0, pixelRatio = 1;
let x = 0, y = 0, targetX = 0, targetY = 0;
let ripples = [], frame = 0, lastTime = 0;
const particles = Array.from({ length: ambientSettings.particles }, () => ({
    x: Math.random(), y: Math.random(),
    phase: Math.random() * Math.PI * 2,
    size: 0.9 + Math.random() * 1.3
}));

function resizeBackground() {
    width = document.documentElement.clientWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    if (context) context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function reactToPointer(event) {
    if (motionPreference.matches) return;
    targetX = (event.clientX / Math.max(width, 1) - 0.5) * 2 * ambientSettings.movement;
    targetY = (event.clientY / Math.max(height, 1) - 0.5) * 2 * ambientSettings.movement;
}

function resetPosition() {
    targetX = 0;
    targetY = 0;
}

// Ondas apenas em espaços livres, nunca em cima de elementos do layout.
function reactToTap(event) {
    if (motionPreference.matches || event.button !== 0) return;
    if (event.target.closest('a, button, input, select, textarea, label, [role="button"], nav, .card, .founder, .hero-art, .news, h1, h2, h3, p')) return;
    reactToPointer(event);
    ripples.push({ x: event.clientX, y: event.clientY, start: performance.now() });
    if (ripples.length > 6) ripples.shift();
}

function animateBackground(time) {
    frame = 0;
    if (motionPreference.matches || document.hidden || !context) return;
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16.7;
    lastTime = time;
    const smoothing = 1 - Math.pow(1 - ambientSettings.inertia, elapsed / 16.7);
    x += (targetX - x) * smoothing;
    y += (targetY - y) * smoothing;
    root.style.setProperty('--ambient-x', `${x.toFixed(2)}px`);
    root.style.setProperty('--ambient-y', `${y.toFixed(2)}px`);
    root.style.setProperty('--grid-x', `${(x * 0.35).toFixed(2)}px`);
    root.style.setProperty('--grid-y', `${(y * 0.35).toFixed(2)}px`);
    context.clearRect(0, 0, width, height);

    // Partículas ambientais discretas, sem interação direta com a interface.
    for (const particle of particles) {
        const drift = Math.sin(time * 0.0005 + particle.phase);
        context.fillStyle = `rgba(100, 228, 223, ${ambientSettings.particleBrightness * (0.65 + (drift + 1) * 0.175)})`;
        context.shadowColor = "#64e4df";
        context.shadowBlur = 7;
        context.beginPath();
        context.arc(particle.x * width + x * 0.5, particle.y * height + y * 0.5 + drift * 5, particle.size, 0, Math.PI * 2);
        context.fill();
    }

    context.shadowBlur = 0;
    ripples = ripples.filter(ripple => time - ripple.start < ambientSettings.rippleDuration);
    for (const ripple of ripples) {
        const progress = Math.max(0, (time - ripple.start) / ambientSettings.rippleDuration);
        context.strokeStyle = `rgba(100, 228, 223, ${(1 - progress) * ambientSettings.rippleOpacity})`;
        context.lineWidth = 1;
        context.beginPath();
        context.arc(ripple.x, ripple.y, 5 + progress * ambientSettings.rippleRadius, 0, Math.PI * 2);
        context.stroke();
    }
    frame = requestAnimationFrame(animateBackground);
}

function updateAnimationState() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    if (motionPreference.matches || document.hidden) {
        resetPosition();
        x = y = 0;
        ripples = [];
        for (const variable of ['--ambient-x', '--ambient-y', '--grid-x', '--grid-y']) root.style.removeProperty(variable);
        if (context) context.clearRect(0, 0, width, height);
    } else if (context) {
        frame = requestAnimationFrame(animateBackground);
    }
}

resizeBackground();
window.addEventListener('resize', resizeBackground, { passive: true });
window.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') reactToPointer(event);
}, { passive: true });
window.addEventListener('pointerdown', reactToTap, { passive: true });
window.addEventListener('pointerup', event => {
    if (event.pointerType !== 'mouse') resetPosition();
}, { passive: true });
window.addEventListener('pointercancel', resetPosition, { passive: true });
document.documentElement.addEventListener('pointerleave', resetPosition);
window.addEventListener('blur', resetPosition);
motionPreference.addEventListener('change', updateAnimationState);
document.addEventListener('visibilitychange', updateAnimationState);
updateAnimationState();

// ENTRADA SUAVE — seções aparecem uma única vez durante a rolagem.
if ('IntersectionObserver' in window && !motionPreference.matches) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.remove('reveal-pending');
                observer.unobserve(entry.target);
            }
        }
    }, { threshold: 0.08 });
    document.querySelectorAll('.section').forEach(section => {
        // Não esconder seções que já estão visíveis ao carregar a página.
        if (section.getBoundingClientRect().top < window.innerHeight) return;
        section.classList.add('reveal-ready', 'reveal-pending');
