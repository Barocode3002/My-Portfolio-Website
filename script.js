// --- Enhanced Mobile Navigation Logic ---
let menuToggle, mainNavigation, navLinks, menuOverlay, headerEl;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Remove setTimeout and initialize directly
    initializeMenu();
    setupActiveLinks();
    initializeAnimations();
});

function initializeMenu() {
    console.log('Initializing menu...');
    
    // Get menu elements with multiple selector attempts
    menuToggle = document.querySelector('.menu-toggle');
    mainNavigation = document.querySelector('nav.navigation') || document.querySelector('.navigation');
    headerEl = document.querySelector('header');

    // Reuse existing overlay if present; otherwise create it inside header
    menuOverlay = document.querySelector('.menu-overlay');
    if (!menuOverlay) {
        menuOverlay = document.createElement('div');
        menuOverlay.className = 'menu-overlay';
        if (headerEl) {
            headerEl.appendChild(menuOverlay);
        } else {
            // Fallback to body if header not found
            document.body.appendChild(menuOverlay);
        }
    }
    
    console.log('Menu elements:', { menuToggle, mainNavigation, menuOverlay });
    
    if (!menuToggle || !mainNavigation) {
        console.error('Menu elements not found!');
        return;
    }
    
    // Ensure menu starts closed
    mainNavigation.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    
    // Get navigation links
    navLinks = Array.from(mainNavigation.querySelectorAll('a'));
    console.log('Found nav links:', navLinks.length);
    
    // Toggle menu function for sidebar
    function toggleMenu() {
        const isOpening = !mainNavigation.classList.contains('menu-open');
        const icon = menuToggle.querySelector('i');
        
        if (isOpening) {
            // Show menu and overlay
            mainNavigation.style.display = 'flex';
            menuOverlay.style.display = 'block';
            document.body.classList.add('menu-open');
            
            // Force reflow to enable transition
            void mainNavigation.offsetWidth;
            
            // Add classes with a small delay for smooth transition
            setTimeout(() => {
                mainNavigation.classList.add('menu-open');
                menuOverlay.classList.add('visible');
                document.body.style.overflow = 'hidden';
            }, 10);
            
            // Change menu icon to X
            if (icon) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        } else {
            // Close menu with smooth transition
            mainNavigation.classList.remove('menu-open');
            menuOverlay.classList.remove('visible');
            document.body.classList.remove('menu-open');
            document.body.style.overflow = '';
            
            // Change menu icon back to bars
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            
            // Wait for transition to complete before hiding elements
            setTimeout(() => {
                if (!mainNavigation.classList.contains('menu-open')) {
                    mainNavigation.style.display = 'none';
                    menuOverlay.style.display = 'none';
                }
            }, 300);
        }
        
        // Update ARIA attributes
        menuToggle.setAttribute('aria-expanded', isOpening);
        menuToggle.setAttribute('aria-label', isOpening ? 'Close menu' : 'Open menu');
        console.log('Menu toggled:', isOpening ? 'opened' : 'closed');
    }
    
    // Add click event to menu toggle button
    menuToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu();
    });
    
    // Add touch event handling for mobile
    if (menuToggle && mainNavigation) {
        menuToggle.addEventListener('touchend', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMenu();
        });
    }
    
    // Close menu when clicking overlay or outside
    function handleDocumentClick(e) {
        if (mainNavigation.classList.contains('menu-open') && 
            !mainNavigation.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            console.log('Clicked outside menu, closing...');
            toggleMenu();
        }
    }
    
    // Add event listeners
    document.addEventListener('click', handleDocumentClick);
    menuOverlay.addEventListener('click', toggleMenu);
    
    // Close menu when pressing Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mainNavigation.classList.contains('menu-open')) {
            toggleMenu();
        }
    });
    
    // Prevent menu from closing when clicking inside navigation
    mainNavigation.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // Close menu when clicking on a nav link (for mobile)
    navLinks.forEach((link, index) => {
        link.addEventListener('click', function(e) {
            console.log(`Nav link ${index} clicked`);
            // Always close menu when nav link is clicked on mobile
            if (window.innerWidth <= 768) {
                setTimeout(() => {
                    closeMenu();
                }, 150); // Small delay for smooth UX
            }
        });
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        const isDesktop = window.innerWidth > 768;
        if (isDesktop) {
            // Ensure menu is closed and reset inline styles for desktop
            closeMenu();
            mainNavigation.style.display = '';
            menuOverlay.classList.remove('visible');
            menuOverlay.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    // Handle ESC key to close menu
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mainNavigation.classList.contains('menu-open')) {
            closeMenu();
        }
    });
    
    console.log('Menu initialized successfully');
}

// Helper function to open menu
function openMenu() {
    console.log('Opening menu...');
    mainNavigation.classList.add('menu-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    
    // Change hamburger icon to X
    const icon = menuToggle.querySelector('i');
    if (icon) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
    
    // Force a reflow to ensure styles are applied
    mainNavigation.offsetHeight;
    
    console.log('Menu opened, classes:', mainNavigation.className);
}

// Helper function to close menu
function closeMenu() {
    console.log('Closing menu...');
    mainNavigation.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    
    // Reset hamburger icon
    const icon = menuToggle.querySelector('i');
    if (icon) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
    // Hide overlay and restore body scroll
    if (menuOverlay) {
        menuOverlay.classList.remove('visible');
        menuOverlay.style.display = 'none';
    }
    document.body.style.overflow = '';

    // On mobile, also hide the sidebar nav after transition; on desktop, rely on CSS
    setTimeout(() => {
        if (window.innerWidth <= 768) {
            mainNavigation.style.display = 'none';
        } else {
            mainNavigation.style.display = '';
        }
    }, 300);

    console.log('Menu closed, classes:', mainNavigation.className);
}

function setupActiveLinks() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.navigation a');
    
    console.log('Setting up active links for path:', currentPath);
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href) return;
        
        // Check if the current path matches the link's href
        const isHome = /index\.html?$/.test(currentPath) || /\/$/.test(currentPath) || currentPath === '';
        if ((isHome && href.includes('index.html')) || currentPath.includes(href)) {
            link.classList.add('active');
        }
        
        // Handle hash links
        if (href.startsWith('#') && window.location.hash === href) {
            link.classList.add('active');
        }
        
        // Add click handler for active state
        link.addEventListener('click', function(e) {
            // Remove active from all links
            navLinks.forEach(otherLink => otherLink.classList.remove('active'));
            // Add active to clicked link
            this.classList.add('active');
            
            console.log('Active link set to:', this.textContent);
        });
    });
}

function initializeAnimations() {
    // --- Reusable JavaScript Typing Animation Function ---
    function createTypingAnimation(elementId, phrases, initialDelete = false) {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        // Use requestAnimationFrame for smoother animation
        let lastTime = 0;
        const animate = (currentTime) => {
            // --- existing code ---
            requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);

        let phraseIndex = 0;
        let charIndex = initialDelete ? phrases[0].length : 0; 
        let isDeleting = initialDelete; 
        
        const typingSpeed = 100;
        const erasingSpeed = 50;
        const pauseBeforeNextPhrase = 2000;
        const initialDelay = 500;

        // If not initially deleting, clear the content to start fresh
        if (!initialDelete) {
            element.textContent = '';
        } else {
            element.textContent = phrases[0];
        }

        function typeWriterLoop() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                element.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                element.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            let currentSpeed = isDeleting ? erasingSpeed : typingSpeed;

            if (!isDeleting && charIndex === currentPhrase.length) {
                currentSpeed = pauseBeforeNextPhrase;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                currentSpeed = typingSpeed;
            }

            if (elementId === 'typewriter-h3-text' && !isDeleting && charIndex === currentPhrase.length) {
                return; 
            }

            setTimeout(typeWriterLoop, currentSpeed);
        }

        setTimeout(typeWriterLoop, initialDelay);
    }

    // --- Initialize Typing Animations for H2 and H3 ---
    createTypingAnimation('typewriter-text', ["Hi There","I'm Mohssen","Front-End Developer"], false);
    setTimeout(() => {
        createTypingAnimation('typewriter-h3-text', ["Your Vision, My Code"], false);
    }, 8000);

    // --- Back-to-Top Button ---
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    const toggleBackToTop = () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    };
    
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    toggleBackToTop();
}

// Debug function to check menu status
function debugMenu() {
    console.log('=== MENU DEBUG INFO ===');
    console.log('Menu toggle element:', menuToggle);
    console.log('Navigation element:', mainNavigation);
    console.log('Navigation classes:', mainNavigation?.className);
    console.log('Menu is open:', mainNavigation?.classList.contains('menu-open'));
    console.log('Navigation links count:', navLinks?.length);
    console.log('Window width:', window.innerWidth);
    console.log('======================');
}

// Make debug function available globally
window.debugMenu = debugMenu;