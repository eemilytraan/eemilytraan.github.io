// add the click effect for animation for button
const menu = document.querySelector('#mobile-menu'); // id of button
const menuLinks = document.querySelector('.navbar__menu');

// target ul to trigger on click
menu.addEventListener('click', function() {
    menu.classList.toggle('is-active');
    menuLinks.classList.toggle('active');
});


/* =========================
   PROJECT VIDEO PLAYBACK
   ========================= */

const projectVideos = document.querySelectorAll('.project-video');

projectVideos.forEach(video => {

    const card = video.closest('.project-card');

    let hasStarted = false;


    // Make sure video begins paused
    video.addEventListener('loadeddata', () => {
        video.pause();
        video.currentTime = 0;
    });


    // HOVER:
    // Pause the video while the project description is visible
    card.addEventListener('mouseenter', () => {

        if (hasStarted && !video.paused) {
            video.pause();
        }

    });


    // UNHOVER:
    // Start the video for the first time,
    // or resume from where it was paused
    card.addEventListener('mouseleave', () => {

        hasStarted = true;

        video.play().catch(error => {
            console.error('Video playback failed:', error);
        });

    });


    // FINISHED:
    // Return to the first frame and wait for another hover/unhover
    video.addEventListener('ended', () => {

        hasStarted = false;

        video.pause();
        video.currentTime = 0;

    });

});