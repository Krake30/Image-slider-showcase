const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const slider = document.querySelector('.slider');
const sliderList = document.querySelector('.slider .list');
const thumbnail = document.querySelector('.thumbnail');

if (!nextBtn || !prevBtn || !slider || !sliderList || !thumbnail) {
    console.error('Image slider could not initialize: required elements are missing.');
} else {
    nextBtn.addEventListener('click', () => moveSlider('next'));
    prevBtn.addEventListener('click', () => moveSlider('prev'));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') moveSlider('next');
        if (event.key === 'ArrowLeft') moveSlider('prev');
    });
}

function moveSlider(direction) {
    const sliderItems = sliderList.querySelectorAll('.item');
    const thumbnailItems = thumbnail.querySelectorAll('.item');

    if (!sliderItems.length || !thumbnailItems.length) return;

    slider.classList.remove('next', 'prev');

    if (direction === 'next') {
        sliderList.appendChild(sliderItems[0]);
        thumbnail.appendChild(thumbnailItems[0]);
        slider.classList.add('next');
    } else {
        sliderList.prepend(sliderItems[sliderItems.length - 1]);
        thumbnail.prepend(thumbnailItems[thumbnailItems.length - 1]);
        slider.classList.add('prev');
    }

    window.clearTimeout(moveSlider.animationTimeout);
    moveSlider.animationTimeout = window.setTimeout(() => {
        slider.classList.remove('next', 'prev');
    }, direction === 'prev' ? 1500 : 500);
}
