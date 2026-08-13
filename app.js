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

const canHover = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
).matches;


projectVideos.forEach(video => {

    const card = video.closest('.project-card');

    if (!card) return;

    let hasStarted = false;


    /* =========================
       INITIAL VIDEO SETUP
       ========================= */

    video.muted = true;
    video.playsInline = true;

    /*
       Force the browser to load the video.
       This is especially important on mobile,
       where the first frame may otherwise
       appear as a black box.
    */

    video.preload = 'auto';
    video.load();


    /*
       Once metadata is available, move slightly
       into the video so the browser actually
       decodes and displays a frame.
    */

    video.addEventListener('loadedmetadata', () => {

        video.pause();

        if (video.duration > 0) {
            video.currentTime = 0.01;
        }

    });


    /*
       Once that frame has been decoded,
       leave the video paused there.

       This becomes the visible "thumbnail"
       without needing a poster image.
    */

    video.addEventListener('seeked', () => {

        if (!hasStarted) {
            video.pause();
        }

    });


    /* =========================
       DESKTOP / HOVER DEVICES
       ========================= */

    if (canHover) {

        /*
           HOVER:
           Pause while description is visible.
        */

        card.addEventListener('mouseenter', () => {

            if (hasStarted && !video.paused) {
                video.pause();
            }

        });


        /*
           UNHOVER:
           Start or resume video.
        */

        card.addEventListener('mouseleave', () => {

            hasStarted = true;

            video.play().catch(error => {
                console.error('Video playback failed:', error);
            });

        });

    }


    /* =========================
       MOBILE / TOUCH DEVICES
       ========================= */

    else {

        /*
           Tap video to play/pause.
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

        /*
           Return to the same visible first frame.
        */

        video.currentTime = 0.01;

    });

});