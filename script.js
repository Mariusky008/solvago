document.addEventListener('DOMContentLoaded', () => {
    let currentSlideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    
    // Dynamic numbering for slide indicators
    slides.forEach((slide, idx) => {
        const label = slide.querySelector('.slide-number');
        if (label) {
            const num = String(idx + 1).padStart(2, '0');
            label.textContent = num;
        }
    });
    
    let zoomOverlay = null;
    function openZoomOverlay(src) {
        if (zoomOverlay) return;
        zoomOverlay = document.createElement('div');
        zoomOverlay.className = 'zoom-overlay';
        const zoomImg = document.createElement('img');
        zoomImg.className = 'zoom-overlay-image';
        zoomImg.src = src;
        zoomOverlay.appendChild(zoomImg);
        document.body.appendChild(zoomOverlay);
        const close = () => {
            if (!zoomOverlay) return;
            zoomOverlay.removeEventListener('click', close);
            document.body.removeChild(zoomOverlay);
            zoomOverlay = null;
        };
        zoomOverlay.addEventListener('click', close);
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape' && zoomOverlay) {
                close();
                document.removeEventListener('keydown', escHandler);
            }
        });
    }
    document.querySelectorAll('.product-shot').forEach(img => {
        img.addEventListener('click', () => openZoomOverlay(img.src));
    });

    function showSlide(index) {
        // Wrap around
        if (index >= totalSlides) {
            currentSlideIndex = 0;
        } else if (index < 0) {
            currentSlideIndex = totalSlides - 1;
        } else {
            currentSlideIndex = index;
        }

        // Remove active class from all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
            
            // Optional: reset animations by cloning and replacing or just removing class
            // Since we use 'active' class to trigger animations in CSS, removing it is enough.
            // However, to ensure replay, we need to wait for the transition to finish or just force reflow?
            // The display: none below handles the "reset" effectively because elements leave the DOM flow.
            
            slide.style.display = 'none'; // Ensure hidden
        });

        // Add active class to current slide
        const currentSlide = slides[currentSlideIndex];
        currentSlide.style.display = 'flex'; // Make visible before adding opacity
        
        // Force Reflow to restart CSS animations reliably
        void currentSlide.offsetWidth; 

        // Small timeout to allow display:flex to apply before opacity transition
        setTimeout(() => {
            currentSlide.classList.add('active');
        }, 10);
    }

    // Initialize first slide
    showSlide(0);

    // Global function for buttons
    window.changeSlide = function(direction) {
        showSlide(currentSlideIndex + direction);
    };

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (zoomOverlay) {
            if (e.key === 'Escape') {
                const overlay = zoomOverlay;
                if (overlay) {
                    document.body.removeChild(overlay);
                    zoomOverlay = null;
                }
            }
            return;
        }
        if (e.key === 'ArrowRight' || e.key === 'Space') {
            changeSlide(1);
        } else if (e.key === 'ArrowLeft') {
            changeSlide(-1);
        }
    });
});