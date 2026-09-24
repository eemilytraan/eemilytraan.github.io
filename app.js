/* =========================
   MOBILE NAVIGATION
   ========================= */

const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');

if (menu && menuLinks) {
    menu.addEventListener('click', () => {
        menu.classList.toggle('is-active');
        menuLinks.classList.toggle('active');
    });
}


/* =========================
   PROJECT VIDEO PLAYBACK
   ========================= */

const desktopCards = window.matchMedia('(min-width: 901px)');
const projectVideos = document.querySelectorAll('.project-video');

projectVideos.forEach(video => {
    const card = video.closest('.project-card');
    if (!card) return;

    let hasStarted = false;

    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.load();

    // Show the first frame instead of an empty video box.
    video.addEventListener('loadedmetadata', () => {
        if (!hasStarted && video.duration > 0) {
            video.currentTime = 0.01;
        }
    });

    function toggleVideo() {
        if (video.paused) {
            hasStarted = true;

            video.play().catch(error => {
                console.error('Video playback failed:', error);
            });
        } else {
            video.pause();
        }
    }

    // Desktop: each time the pointer enters, play or pause.
    card.addEventListener('mouseenter', () => {
        if (desktopCards.matches) {
            toggleVideo();
        }
    });

    // Leaving the card does nothing; a playing video keeps playing.

    // Mobile: tap the video to play or pause.
    video.addEventListener('click', () => {
        if (!desktopCards.matches) {
            toggleVideo();
        }
    });

    // Stop at the end and wait for another hover or tap.
    video.addEventListener('ended', () => {
        hasStarted = false;
        video.pause();
        video.currentTime = 0.01;
    });
});