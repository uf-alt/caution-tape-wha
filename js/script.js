document.addEventListener('DOMContentLoaded', function() {
    const heroButton = document.querySelector('.hero-button');
    const nav = document.getElementById('minimalNav');

    heroButton.addEventListener('click', function() {
        console.log('Terminal command executed: execute_next');
    });

    // Navigation scroll detection
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
});