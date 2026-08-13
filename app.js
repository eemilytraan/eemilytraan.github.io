/* =========================
   MOBILE NAVIGATION
   ========================= */

const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');

if (menu && menuLinks) {
    menu.addEventListener('click', function () {
        menu.classList.toggle('is-active');
        menuLinks.classList.toggle('active');
    });
}


/* =========================
   PROJECT VIDEO PLAYBACK
   ========================= */

const projectVideos = document.querySelectorAll('.project-video');

/*
   Detect the type of device based on interaction capability,
   NOT screen width.

   Desktop/laptop:
   - has a precise pointer (mouse/trackpad)
   - supports hover

   Phone/tablet:
   - typically has a coarse pointer
   - does not have true hover
*/

const canHover = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
).matches;


projectVideos.forEach(video => {

    const card = video.closest('.project-card');

    if (!card) return;

    let hasStarted = false;


    /* -------------------------
       INITIAL VIDEO STATE
       ------------------------- */

    video.muted = true;
    video.playsInline = true;

    video.addEventListener('loadeddata', () => {
        video.pause();
        video.currentTime = 0;
    });


    /* =========================
       DESKTOP / LAPTOP
       ========================= */

    if (canHover) {

        /*
           HOVER:
           Description appears over the video.

           If the video is currently playing,
           pause it so the user can read.
        */

        card.addEventListener('mouseenter', () => {

            if (hasStarted && !video.paused) {
                video.pause();
            }

        });


        /*
           UNHOVER:

           First time:
           Start video from the beginning.

           Later:
           Resume video from wherever it was
           paused when the user hovered again.
        */

        card.addEventListener('mouseleave', () => {

            hasStarted = true;

            video.play().catch(error => {
                console.error('Video playback failed:', error);
            });

        });

    }


    /* =========================
       MOBILE / TOUCH DEVICE
       ========================= */

    else {

        /*
           Mobile has no hover.

           The new CSS already displays:
           VIDEO
           TITLE
           DESCRIPTION

           Therefore, tapping the actual video
           toggles play/pause.
        */

        video.addEventListener('click', () => {

            if (video.paused) {

                hasStarted = true;

                video.play().catch(error => {
                    console.error('Video playback failed:', error);
                });

            } else {

                video.pause();

            }

        });

    }


    /* =========================
       VIDEO FINISHED
       ========================= */

    video.addEventListener('ended', () => {

        hasStarted = false;

        video.pause();
        video.currentTime = 0;

    });

});