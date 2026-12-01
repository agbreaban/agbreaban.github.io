function setExpanded(button, panel, isExpanded) {
    button.setAttribute('aria-expanded', String(isExpanded));
    panel.classList.toggle('show', isExpanded);
}

const menuButton = document.querySelector('.navbar-toggler');
const menu = document.getElementById(menuButton.getAttribute('aria-controls'));

menuButton.addEventListener('click', () => {
    setExpanded(menuButton, menu, !menu.classList.contains('show'));
});

for (const link of menu.querySelectorAll('.nav-link')) {
    link.addEventListener('click', () => {
        setExpanded(menuButton, menu, false);
    });
}

document.getElementById('mainNav').addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('show')) {
        setExpanded(menuButton, menu, false);
        menuButton.focus();
    }
});

for (const button of document.querySelectorAll('.showAbstract')) {
    const abstract = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
        setExpanded(button, abstract, !abstract.classList.contains('show'));
    });
}
