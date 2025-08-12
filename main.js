// This script handles the full-page scrolling and animations for the portfolio.
document.addEventListener('DOMContentLoaded', () => {
    // Select all full-page sections and navigation elements
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const navDots = document.querySelectorAll('.nav-dot');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    let currentSectionIndex = 0;
    let isScrolling = false;

    // Function to update the active navigation links and dots
    const updateNavigation = (index) => {
        // Remove 'active' class from all nav links and dots
        navLinks.forEach(link => link.classList.remove('active'));
        navDots.forEach(dot => dot.classList.remove('active'));

        // Add 'active' class to the correct nav link and dot
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref && linkHref.substring(1) === sections[index].id) {
                link.classList.add('active');
            }
        });
        navDots.forEach(dot => {
            if (dot.dataset.navTarget === sections[index].id) {
                dot.classList.add('active');
            }
        });
    };

    // Function to scroll to a specific section with an animation
    const scrollToSection = (index) => {
        // Prevent scrolling if already in motion or index is out of bounds
        if (isScrolling || index < 0 || index >= sections.length) {
            return;
        }

        isScrolling = true;
        
        // Get the main container and apply the translateY transform
        const mainContainer = document.getElementById('main-container');
        mainContainer.style.transform = `translateY(-${index * 100}vh)`;
        mainContainer.style.transition = 'transform 1s cubic-bezier(0.86, 0, 0.07, 1)';

        // Remove active class from all sections and add it to the current one
        sections.forEach((section, i) => {
            section.classList.remove('active');
            if (i === index) {
                section.classList.add('active');
            }
        });

        currentSectionIndex = index;
        updateNavigation(currentSectionIndex);

        // Reset the isScrolling flag after the transition is complete
        setTimeout(() => {
            isScrolling = false;
        }, 1200); // This delay should match the CSS transition duration
    };

    // Handle scroll wheel events for desktop
    window.addEventListener('wheel', (e) => {
        // Use a simple debounce to prevent rapid scrolling
        if (isScrolling) return;

        if (e.deltaY > 0) {
            scrollToSection(currentSectionIndex + 1);
        } else {
            scrollToSection(currentSectionIndex - 1);
        }
    });

    // Handle keydown events for up/down arrows
    window.addEventListener('keydown', (e) => {
        if (isScrolling) return;

        if (e.key === 'ArrowDown') {
            scrollToSection(currentSectionIndex + 1);
        } else if (e.key === 'ArrowUp') {
            scrollToSection(currentSectionIndex - 1);
        }
    });

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.target.getAttribute('href').substring(1);
            const targetIndex = Array.from(sections).findIndex(section => section.id === targetId);
            if (targetIndex !== -1) {
                scrollToSection(targetIndex);
            }
            // Close mobile menu after clicking a link
            mobileMenu.classList.remove('open');
            document.body.style.overflow = 'hidden';
        });
    });

    navDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const targetId = dot.dataset.navTarget;
            const targetIndex = Array.from(sections).findIndex(section => section.id === targetId);
            if (targetIndex !== -1) {
                scrollToSection(targetIndex);
            }
        });
    });

    // Handle mobile menu toggle
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        // Toggle body overflow to prevent background scrolling
        if (mobileMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'hidden'; // Keep overflow hidden for full page scroll
        }
    });

    // Add touch support for mobile swiping
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    });

    window.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        const deltaY = touchEndY - touchStartY;
        // Check for a significant swipe movement
        if (deltaY > 50) {
            // Swipe down to go to previous section
            scrollToSection(currentSectionIndex - 1);
        } else if (deltaY < -50) {
            // Swipe up to go to next section
            scrollToSection(currentSectionIndex + 1);
        }
    });

    // Set up the initial state
    // We need to wait for all images to load before setting the initial section
    // to prevent a jumpy load on some devices.
    window.addEventListener('load', () => {
        scrollToSection(0);
        sections[0].classList.add('active');
        updateNavigation(0);
    });
});
