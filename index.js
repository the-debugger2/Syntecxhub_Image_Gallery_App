const images = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.close');

let currentImageIndex = 0;
let visibleImages = [];

// Initialize visible images (respecting current filter)
function updateVisibleImages() {
    visibleImages = Array.from(images).filter(img => {
        const item = img.closest('.gallery-item');
        return item && item.offsetParent !== null; // Check if visible
    });
}

// Open lightbox with image
function openLightbox(index) {
    updateVisibleImages();
    if (index >= 0 && index < visibleImages.length) {
        currentImageIndex = index;
        const img = visibleImages[index];
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = img.alt;
        lightbox.classList.add('show');
    }
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('show');
}

// Navigate to next image
function nextImage() {
    if (visibleImages.length > 0) {
        currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
        openLightbox(currentImageIndex);
    }
}

// Navigate to previous image
function previousImage() {
    if (visibleImages.length > 0) {
        currentImageIndex = (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
        openLightbox(currentImageIndex);
    }
}

// Click on gallery images to open lightbox
images.forEach((img, index) => {
    img.addEventListener('click', () => {
        updateVisibleImages();
        const visibleIndex = visibleImages.indexOf(img);
        openLightbox(visibleIndex);
    });
});

// Close button
closeBtn.addEventListener('click', closeLightbox);

// Click outside image to close
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('show')) return;

    switch (e.key) {
        case 'ArrowRight':
            nextImage();
            break;
        case 'ArrowLeft':
            previousImage();
            break;
        case 'Escape':
            closeLightbox();
            break;
    }
});