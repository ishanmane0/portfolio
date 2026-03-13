// Initialize Lucide icons
lucide.createIcons();

// Custom cursor glow
const cursorGlow = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Only show custom cursor glow on larger screens
    if (window.innerWidth > 768) {
        cursorGlow.style.opacity = '1';
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    } else {
        cursorGlow.style.opacity = '0';
    }
});

document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
});

// Navigation logic (Single Page Application style)
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
const pageSections = document.querySelectorAll('.page-section');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const closeMenuToggle = document.getElementById('close-menu-toggle');
const mobileNavOverlay = document.getElementById('mobile-nav');
const navbar = document.querySelector('.navbar');

// Toggle mobile menu
mobileMenuToggle.addEventListener('click', () => {
    mobileNavOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
});

closeMenuToggle.addEventListener('click', () => {
    mobileNavOverlay.classList.remove('open');
    document.body.style.overflow = 'auto';
});

// Navigate to section
window.navigateTo = function(targetId) {
    // Hide all sections
    pageSections.forEach(section => {
        section.classList.remove('active');
    });

    // Update active nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.target === targetId) {
            link.classList.add('active');
        }
    });

    // Show target section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
        // Scroll to top of the page smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Close mobile menu if open
    mobileNavOverlay.classList.remove('open');
    document.body.style.overflow = 'auto';
    
    // Update URL hash without jumping
    if(history.pushState) {
        history.pushState(null, null, '#' + targetId);
    } else {
        window.location.hash = targetId;
    }
};

// Listen for nav link clicks
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.dataset.target;
        navigateTo(target);
    });
});

// Handle initial load based on URL hash
window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        navigateTo(hash);
    }
    
    // Add small delay for animations to trigger smoothly
    setTimeout(() => {
        const title = document.querySelector('.hero-title');
        if(title) title.style.opacity = "1";
    }, 100);
});

// Scroll behavior for navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Handle Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent page reload
        
        // Change button text to indicate sending
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Message Sent! <i data-lucide="check" class="icon-sm"></i>';
        lucide.createIcons();
        btn.style.backgroundColor = '#10b981'; // Green success color
        btn.style.color = 'white';
        
        // Reset form
        contactForm.reset();
        
        // Revert button after 3 seconds
        setTimeout(() => {
            btn.innerHTML = originalText;
            lucide.createIcons();
            btn.style.backgroundColor = '';
            btn.style.color = '';
        }, 3000);
    });
}
