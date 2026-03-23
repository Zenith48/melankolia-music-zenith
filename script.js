document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.carousel');
    const prevButton = document.querySelector('.carousel-button.prev');
    const nextButton = document.querySelector('.carousel-button.next');
    const itemWidth = 320; // item width + gap
    let isDown = false;
    let startX;
    let scrollLeft;
    let isDragging = false;

    // Mouse Events
    carousel.addEventListener('mousedown', (e) => {
        isDown = true;
        isDragging = false;
        carousel.style.cursor = 'grabbing';
        startX = e.pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
    });

    carousel.addEventListener('mouseleave', () => {
        isDown = false;
        carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mouseup', () => {
        isDown = false;
        carousel.style.cursor = 'grab';
        if (!isDragging) {
            // Tıklama işlemi için özel davranış eklenebilir
        }
    });

    carousel.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        isDragging = true;
        const x = e.pageX - carousel.offsetLeft;
        const walk = (x - startX) * 1.5; // Hassasiyet artırıldı
        carousel.scrollLeft = scrollLeft - walk;
    });

    // Touch Events
    carousel.addEventListener('touchstart', (e) => {
        startX = e.touches[0].pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
        isDragging = false;
    });

    carousel.addEventListener('touchmove', (e) => {
        if (e.touches.length !== 1) return;
        isDragging = true;
        const x = e.touches[0].pageX - carousel.offsetLeft;
        const walk = (x - startX) * 1.5; // Hassasiyet artırıldı
        carousel.scrollLeft = scrollLeft - walk;
        e.preventDefault(); // Sayfa kaydırmayı engelle
    }, { passive: false });

    carousel.addEventListener('touchend', () => {
        if (!isDragging) {
            // Dokunma işlemi için özel davranış eklenebilir
        }
    });

    // Button Navigation
    prevButton.addEventListener('click', () => {
        carousel.scrollBy({
            left: -itemWidth,
            behavior: 'smooth'
        });
    });

    nextButton.addEventListener('click', () => {
        carousel.scrollBy({
            left: itemWidth,
            behavior: 'smooth'
        });
    });

    // Navbar scroll davranışı
    let prevScrollpos = window.pageYOffset;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        const currentScrollPos = window.pageYOffset;
        
        if (prevScrollpos > currentScrollPos) {
            navbar.style.top = "0";
        } else {
            navbar.style.top = "-70px";
        }
        
        prevScrollpos = currentScrollPos;
    });

    // Modal işlemleri
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const closeButton = document.querySelector('.close-button');
    const sliderImages = document.querySelectorAll('.slider-image');

    if (sliderImages.length > 0) {
        sliderImages.forEach(img => {
            img.addEventListener('click', () => {
                modal.style.display = 'flex';
                modalImg.src = img.src;
            });
        });

        closeButton.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                modal.style.display = 'none';
            }
        });
    }
});