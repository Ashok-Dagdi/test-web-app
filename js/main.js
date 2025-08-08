// Initialize Swiper
document.addEventListener("DOMContentLoaded", async () => {
    const res = await fetch('/data/hero.json');
    const heroImages = await res.json();

    const swiperWrapper = document.querySelector('.swiper-wrapper');
    heroImages.forEach(img => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = `<img src="${img}" alt="Hero" class="w-full h-full object-cover" />`;
        swiperWrapper.appendChild(slide);
    });

    new Swiper('.swiper-container', {
        loop: true,
        autoplay: { delay: 5000 },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        effect: 'fade'
    });

    // Initialize Alpine product rendering
    Alpine.store('products').renderProducts();
});