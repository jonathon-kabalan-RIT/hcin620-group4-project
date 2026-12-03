const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');

// Open or close the menu, and tell screen readers which state it is in
function setMenu(isOpen) {
    header.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
}

// Clicking the Menu button flips the menu
toggle.addEventListener('click', () => {
    setMenu(!header.classList.contains('is-open'));
});

// Pressing Escape closes the menu and puts the keyboard focus back on the button
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
    }
});

// Clicking anywhere outside the header closes the menu
document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) {
        setMenu(false);
    }
});