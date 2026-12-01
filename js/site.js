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
