// Portfolio JavaScript - Enhanced Slider with Full-Screen Modal
// Fixed to handle multiple slider containers independently

// Define image data for each section
const projectsData = [
    {
        src: '../assets/(A) BChatLogo.jpeg',
        title: 'The BChat Logo',
        subtitle: 'Modern logo design with clean typography'
    },
    {
        src: '../assets/(B) BChatSplash.jpeg',
        title: 'The BChat Splash Screen',
        subtitle: 'Welcome screen with smooth animations'
    },
    {
        src: '../assets/(C) BChatSignUpPage.jpeg',
        title: 'The BChat SignUp Page',
        subtitle: 'User-friendly registration interface'
    },
    {
        src: '../assets/(D) BChatChatsScreenList.jpeg',
        title: 'The BChat Chats Screen Page',
        subtitle: 'Intuitive chat list with modern design'
    },
    {
        src: '../assets/(E) BChatChatScreen.jpeg',
        title: 'The BChat Chat Screen',
        subtitle: 'Real-time messaging interface'
    },
    {
        src: '../assets/(F) BChatCallList.jpeg',
        title: 'The BChat Calls List Page',
        subtitle: 'Call history and management interface'
    },
    {
        src: '../assets/(G) BChatCallScreen.jpeg',
        title: 'The BChat Call Screen',
        subtitle: 'Voice and video calling interface'
    },
    {
        src: '../assets/(H) BChatStoriesPage.jpeg',
        title: 'The BChat Stories (BMemo) Page',
        subtitle: 'Stories feature for sharing moments'
    }
];

const certificatesData = [
    {
        src: '../assets/iti certificate.jpeg',
        title: 'AI Camp Certification - ITI',
        subtitle: 'Information Technology Institute certification'
    },
    {
        src: '../assets/Front End with React Certification-1.png',
        title: 'Front-End Engineering with React.js',
        subtitle: 'Manara learning path certification'
    }
];

// Global variables for modal
let modalCurrentIndex = 0;
let currentModalData = [];
let sliderInstances = new Map();

// Slider class to handle individual slider instances
class SliderInstance {
    constructor(container, dataArray) {
        this.container = container;
        this.data = dataArray;
        this.currentSlide = 0;
        this.slides = container.querySelectorAll('.slide-item');
        this.dots = container.querySelectorAll('.dot');
        this.prevBtn = container.querySelector('.prev');
        this.nextBtn = container.querySelector('.next');
        this.totalSlides = this.slides.length;
        this.slideInterval = null;
        
        this.init();
    }
    
    init() {
        if (!this.totalSlides) return;
        
        // Add click handlers for modal
        this.slides.forEach((slide, index) => {
            const img = slide.querySelector('img');
            if (img) {
                img.style.cursor = 'pointer';
                img.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.openModal(index);
                });
            }
        });
        
        // Navigation event listeners
        if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextSlide());
        if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevSlide());
        
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.showSlide(index);
                this.resetInterval();
            });
        });
        
        // Auto-slide controls
        this.container.addEventListener('mouseenter', () => {
            clearInterval(this.slideInterval);
        });
        
        this.container.addEventListener('mouseleave', () => this.resetInterval());
        
        // Start auto-slide and show first slide
        this.resetInterval();
        this.showSlide(0);
    }
    
    showSlide(index) {
        this.slides.forEach((slide, i) => {
            slide.style.opacity = i === index ? '1' : '0';
            slide.classList.toggle('active', i === index);
        });
        this.dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        this.currentSlide = index;
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.showSlide(this.currentSlide);
        this.resetInterval();
    }
    
    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.showSlide(this.currentSlide);
        this.resetInterval();
    }
    
    resetInterval() {
        clearInterval(this.slideInterval);
        this.slideInterval = setInterval(() => this.nextSlide(), 5000);
    }
    
    pauseAutoSlide() {
        clearInterval(this.slideInterval);
    }
    
    resumeAutoSlide() {
        this.resetInterval();
    }
    
    openModal(index) {
        currentModalData = this.data;
        modalCurrentIndex = index;
        openFullscreenModal();
        this.pauseAutoSlide();
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeSliders();
    initializeFullscreenModal();
});

/**
 * Initialize all slider containers
 */
function initializeSliders() {
    const containers = document.querySelectorAll('.slider-container');
    
    containers.forEach((container) => {
        // Determine which data to use based on parent section
        let dataArray;
        const projectsSection = container.closest('.projects');
        const certificatesSection = container.closest('.certificates');
        
        if (projectsSection) {
            dataArray = projectsData;
        } else if (certificatesSection) {
            dataArray = certificatesData;
        } else {
            dataArray = projectsData; // fallback
        }
        
        // Create and store slider instance
        const sliderInstance = new SliderInstance(container, dataArray);
        sliderInstances.set(container, sliderInstance);
    });
}

/**
 * Initialize full-screen modal functionality
 */
function initializeFullscreenModal() {
    const modal = document.getElementById('fullscreenModal');
    if (!modal) return;
    
    const closeBtn = modal.querySelector('.modal-close');
    const prevBtn = modal.querySelector('.modal-prev');
    const nextBtn = modal.querySelector('.modal-next');
    
    // Close button event listener
    if (closeBtn) {
        closeBtn.addEventListener('click', closeFullscreenModal);
    }
    
    // Navigation buttons event listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateModal(-1);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navigateModal(1);
        });
    }
    
    // Close modal when clicking outside the image
    modal.addEventListener('click', function(e) {
        if (e.target === modal || e.target.classList.contains('modal-container')) {
            closeFullscreenModal();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (modal.classList.contains('active')) {
            switch(e.key) {
                case 'Escape':
                    closeFullscreenModal();
                    break;
                case 'ArrowLeft':
                    navigateModal(-1);
                    break;
                case 'ArrowRight':
                    navigateModal(1);
                    break;
            }
        }
    });
}

/**
 * Open full-screen modal
 */
function openFullscreenModal() {
    const modal = document.getElementById('fullscreenModal');
    
    if (modal && currentModalData.length > 0) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        updateModalContent();
    }
}

/**
 * Close full-screen modal
 */
function closeFullscreenModal() {
    const modal = document.getElementById('fullscreenModal');
    
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Resume auto-slide for all sliders
        sliderInstances.forEach(slider => {
            slider.resumeAutoSlide();
        });
    }
}

/**
 * Navigate within modal
 * @param {number} direction - Direction to navigate (-1 for previous, 1 for next)
 */
function navigateModal(direction) {
    const totalSlides = currentModalData.length;
    modalCurrentIndex = (modalCurrentIndex + direction + totalSlides) % totalSlides;
    updateModalContent();
}

/**
 * Update modal content with current image data
 */
function updateModalContent() {
    const modalImage = document.getElementById('fullscreenImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const modalCounter = document.getElementById('modalCounter');
    const modalLoading = document.getElementById('modalLoading');
    
    if (!modalImage || !currentModalData[modalCurrentIndex]) return;
    
    const data = currentModalData[modalCurrentIndex];
    const totalSlides = currentModalData.length;
    
    // Show loading animation
    if (modalLoading) modalLoading.style.display = 'block';
    if (modalImage) modalImage.style.opacity = '0';
    
    // Update image with loading handler
    modalImage.onload = function() {
        if (modalLoading) modalLoading.style.display = 'none';
        modalImage.style.opacity = '1';
    };
    
    modalImage.onerror = function() {
        if (modalLoading) modalLoading.style.display = 'none';
        modalImage.style.opacity = '1';
        console.error('Failed to load image:', data.src);
    };
    
    // Update modal content
    modalImage.src = data.src;
    modalImage.alt = data.title;
    
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalSubtitle) modalSubtitle.textContent = data.subtitle;
    if (modalCounter) modalCounter.textContent = `${modalCurrentIndex + 1} / ${totalSlides}`;
}

// Global functions for modal (can be called from HTML if needed, but prefer event listeners)
window.openFullscreen = openFullscreenModal;
window.closeFullscreen = closeFullscreenModal;
window.navigateModal = navigateModal;