const links = [...document.querySelectorAll('.case aside nav a')];
const sections = links.map(link => document.querySelector(link.hash));

function updateSection() {
    const active = sections.findLastIndex(section => section.getBoundingClientRect().top <= 130);
    links.forEach((link, index) => {
        if (index === Math.max(0, active)) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}

window.addEventListener('scroll', updateSection, { passive: true });
window.addEventListener('resize', updateSection);
updateSection();

for (const gallery of document.querySelectorAll('.gallery')) {
    const items = [...gallery.querySelectorAll('figure')];
    const controls = document.createElement('div');
    controls.className = 'gallery-controls';
    controls.innerHTML = '<button type="button" aria-label="Previous item">&larr;</button>' +
        '<select aria-label="Choose a photo or video"></select>' +
        '<button type="button" aria-label="Next item">&rarr;</button>';
    const picker = controls.querySelector('select');
    const [previous, next] = controls.querySelectorAll('button');
    gallery.prepend(controls);
    gallery.setAttribute('role', 'region');
    gallery.setAttribute('aria-roledescription', 'carousel');
    items.forEach((item, index) => {
        const caption = item.querySelector('figcaption').textContent;
        picker.add(new Option((index + 1) + ' / ' + items.length + '   ' + caption, index));
        item.hidden = true;
    });

    let current = 0;
    function show(index) {
        const active = items[current];
        active.querySelector('video')?.pause();
        active.hidden = true;
        current = (index + items.length) % items.length;
        picker.selectedIndex = current;
        const item = items[current];
        const video = item.querySelector('video');
        if (video && video.preload === 'none') video.preload = 'metadata';
        item.hidden = false;
    }
    previous.onclick = () => show(picker.selectedIndex - 1);
    next.onclick = () => show(picker.selectedIndex + 1);
    picker.onchange = () => show(picker.selectedIndex);
    show(0);
}

// Move the existing carousel into the dialog so the selected item stays in sync.
const media = document.querySelector('.case #media');
const collection = media?.querySelector('.gallery, figure');
if (collection?.querySelector('img')) {
    const viewer = document.createElement('dialog');
    viewer.className = 'media-viewer';
    viewer.setAttribute('aria-label', 'Project media');
    viewer.innerHTML = '<button type="button" class="viewer-close" aria-label="Close viewer" autofocus>&times;</button>';
    const slot = document.createElement('div');
    collection.before(slot);
    slot.append(collection);
    media.append(viewer);

    const picker = collection.querySelector('select');
    const slides = picker ? [...collection.querySelectorAll('figure')] : [collection];
    function selectSlide(index) {
        if (!picker) return;
        picker.selectedIndex = (index + slides.length) % slides.length;
        picker.dispatchEvent(new Event('change'));
    }

    let opener;
    for (const image of document.querySelectorAll('.case figure img, .case .hero-media img')) {
        const index = slides.findIndex(slide => slide.querySelector('img')?.src === image.src);
        if (index < 0) continue;
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-haspopup', 'dialog');
        image.addEventListener('click', () => {
            if (viewer.open) {
                viewer.close();
                return;
            }
            opener = image;
            slot.style.minHeight = slot.offsetHeight + 'px';
            selectSlide(index);
            viewer.append(collection);
            viewer.showModal();
        });
        image.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                image.click();
            }
        });
    }
    viewer.querySelector('.viewer-close').onclick = () => viewer.close();
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('keydown', event => {
        if (!picker || event.target.matches('select, video')) return;
        if (event.key === 'ArrowLeft') selectSlide(picker.selectedIndex - 1);
        if (event.key === 'ArrowRight') selectSlide(picker.selectedIndex + 1);
    });
    viewer.addEventListener('close', () => {
        collection.querySelector('figure:not([hidden]) video')?.pause();
        slot.append(collection);
        slot.style.minHeight = '';
        const target = opener.closest('[hidden]') ? picker : opener;
        target.focus({preventScroll: true});
    });
}
