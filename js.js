// Snowfall Effect
function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerHTML = '❄';

    // Random horizontal position
    const startPositionX = Math.random() * window.innerWidth;
    snowflake.style.left = startPositionX + 'px';

    // Random size
    const size = Math.random() * 0.8 + 0.5; // Between 0.5 and 1.3
    snowflake.style.fontSize = size + 'em';

    // Random animation duration (speed)
    const duration = Math.random() * 5 + 8; // Between 8 and 13 seconds
    snowflake.style.animationDuration = duration + 's';

    // Random horizontal drift
    const drift = (Math.random() - 0.5) * 100; // Between -50px and 50px
    snowflake.style.setProperty('--drift', drift + 'px');

    // Random delay
    const delay = Math.random() * 5;
    snowflake.style.animationDelay = -delay + 's';

    // Random opacity
    const opacity = Math.random() * 0.4 + 0.4; // Between 0.4 and 0.8
    snowflake.style.opacity = opacity;

    document.body.appendChild(snowflake);

    // Remove snowflake after animation ends
    setTimeout(() => {
        snowflake.remove();
    }, (duration + delay) * 1000);
}

// Create initial snowflakes
function initSnowfall() {
    const numberOfSnowflakes = Math.min(50, Math.floor(window.innerWidth / 20));

    for (let i = 0; i < numberOfSnowflakes; i++) {
        setTimeout(() => {
            createSnowflake();
        }, i * 200);
    }

    // Continue creating snowflakes
    setInterval(() => {
        createSnowflake();
    }, 400);
}

// Smooth scroll and button interactions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize snowfall
    initSnowfall();

    // Add smooth scroll behavior for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optional: Add subtle feedback without visual glitches
    const ctaButton = document.getElementById('ctaButton');
    if (ctaButton) {
        ctaButton.addEventListener('mousedown', function(e) {
            // Prevent any default behavior that might cause visual issues
            e.preventDefault();
        });
    }
});

// Adjust snowfall on window resize
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Snowflakes will automatically adjust on next creation cycle
    }, 250);
});