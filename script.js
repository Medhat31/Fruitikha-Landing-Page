let menu = document.querySelector('.button');
let navList = document.querySelector('.nav-list');
let i = 0;

// Menu Toggling By Click
menu.addEventListener('click', () => {
    if (i == 0) {
        navList.style.display = 'block';
        i = 1;
    } else if (i == 1) {
        navList.style.display = 'none';
        i = 0;
    }
})

// To solve the navbar list disappearing issue

window.addEventListener('resize', () => {
    const navbarWidth = parseInt(window.getComputedStyle(document.querySelector('nav')).width);

    if (navbarWidth > 992) {
        navList.style.display = 'block'; // Ensure it's always visible for wider screens
    } 
});
