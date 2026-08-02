document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.getElementById('sliderContainer');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    if (!sliderContainer || !prevBtn || !nextBtn) return;

    function updateArrowState() {
        const scrollLeft = sliderContainer.scrollLeft;
        const maxScrollLeft = sliderContainer.scrollWidth - sliderContainer.clientWidth;

        if (scrollLeft <= 10) {
            prevBtn.classList.add('disabled');
        } else {
            prevBtn.classList.remove('disabled');
        }

        if (scrollLeft >= maxScrollLeft - 10) {
            nextBtn.classList.add('disabled');
        } else {
            nextBtn.classList.remove('disabled');
        }
    }

    nextBtn.addEventListener('click', () => {
        const pageWidth = sliderContainer.clientWidth;
        sliderContainer.scrollBy({ left: pageWidth, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        const pageWidth = sliderContainer.clientWidth;
        sliderContainer.scrollBy({ left: -pageWidth, behavior: 'smooth' });
    });

    sliderContainer.addEventListener('scroll', updateArrowState);
    updateArrowState();
});
