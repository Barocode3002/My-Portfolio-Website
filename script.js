// --- Three Dashes (Hamburger) Menu Logic ---
const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.getElementById('main-navigation'); // Target the nav element directly
const navLinks = mainNavigation.querySelectorAll('a'); // Get all direct anchor tags in nav

// Function to toggle the main navigation menu for mobile
function toggleMobileMenu() {
    mainNavigation.classList.toggle('menu-open');
    const isOpen = mainNavigation.classList.contains('menu-open');
    menuToggle.setAttribute('aria-expanded', isOpen);
}

// Add event listener for hamburger button
if (menuToggle) {
    menuToggle.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu if user clicks outside of it
window.addEventListener('click', function(event) {
    // Check if the click is outside the menu toggle AND outside the main navigation
    const isClickInsideMenu = mainNavigation.contains(event.target);
    const isClickOnToggle = menuToggle.contains(event.target);

    if (!isClickInsideMenu && !isClickOnToggle) {
        if (mainNavigation.classList.contains('menu-open')) {
            mainNavigation.classList.remove('menu-open');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }
});

// Add click event listeners to navigation links to:
// 1. Set 'active' state
// 2. Close the mobile menu if a link is clicked (on mobile)
navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        // Remove 'active' class from all other navigation links
        navLinks.forEach(otherLink => {
            otherLink.classList.remove('active');
        });
        // Add 'active' class to the clicked link
        this.classList.add('active');

        // If on mobile, close the main navigation menu after a link is clicked
        // Check if the menu is actually open and it's a mobile viewport
        if (window.innerWidth <= 768 && mainNavigation.classList.contains('menu-open')) {
            setTimeout(() => { // Small delay for smooth closing
                mainNavigation.classList.remove('menu-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }, 150); // Adjust delay if needed
        }
    });
});

// Set initial active state based on the current URL (basic simulation)
document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname;
    // Handle root index.html specifically if needed, otherwise matches /pages/about.html etc.
    const homeLink = document.querySelector('.navigation a[href="index.html"]'); 
    if (currentPath === '/' || currentPath === '/index.html' || currentPath === '/index.htm') {
        if (homeLink) homeLink.classList.add('active');
    } else {
        navLinks.forEach(link => {
            const linkPath = link.getAttribute('href');
            if (linkPath && currentPath.includes(linkPath)) { 
                link.classList.add('active');
            }
        });
    }

    // --- Reusable JavaScript Typing Animation Function ---
    function createTypingAnimation(elementId, phrases, initialDelete = false) {
        const element = document.getElementById(elementId);
        
        if (!element) {
            console.error(`Typing animation element with ID '${elementId}' not found!`);
            return;
        }

        let phraseIndex = 0;
        let charIndex = initialDelete ? phrases[0].length : 0; 
        let isDeleting = initialDelete; 
        
        const typingSpeed = 100;
        const erasingSpeed = 50;
        const pauseBeforeNextPhrase = 2000;
        const initialDelay = 500; // Small delay before first animation starts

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
    createTypingAnimation('typewriter-text', ["Hi There","I'm Mohssen!", "Frontend Developer"], true); 
    createTypingAnimation('typewriter-h3-text', ["Your Vision, My Code"], false);
});
