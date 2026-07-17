const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.nav-list');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const isOpen = menu.dataset.open === 'true';
    menu.dataset.open = String(!isOpen);
    menuButton.setAttribute('aria-expanded', String(!isOpen));
  });
}
