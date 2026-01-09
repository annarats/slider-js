export function createSlider({
    trackSelector,
    slideSelector,
    prevSelector,
    nextSelector,
}) {

    const track = document.querySelector(trackSelector);
    const slides = document.querySelectorAll(slideSelector);
    const prevBtn = document.querySelector(prevSelector);
    const nextBtn = document.querySelector(nextSelector);

    let currentIndex = 0;
    const totalSlides = slides.length;

    if (!track || !slides.length || !prevBtn || !nextBtn) {
        console.warn('Elements are not found');
        return;
    }

    function goToSlide(index) {
        currentIndex = index;
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    prevBtn.addEventListener('click', () => {
        goToSlide(
            currentIndex > 0 ? currentIndex - 1 : totalSlides - 1
        )
    })

    nextBtn.addEventListener('click', () => {
        goToSlide(
            currentIndex < totalSlides - 1 ? currentIndex + 1 : 0
        )
    })

}