const toggle = document.querySelector('.hamburger');
const menu = document.querySelector('#menu');

toggle.addEventListener('click', () => {
  menu.classList.toggle('nav__menu--open');
});