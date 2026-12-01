// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add active state to navigation on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    }
});

// Mobile menu toggle (if needed in future)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Send contact form submissions through FormSubmit, which emails the lab inbox.
// FormSubmit requires the recipient to confirm the activation email after the first submission.
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.action = 'https://formsubmit.co/xiaodan.dogn@uts.edu.au';
    contactForm.method = 'POST';

    const addHiddenField = (name, value) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        contactForm.appendChild(input);
    };

    addHiddenField('_subject', 'New message from the Human-AI Innovation Lab website');
    addHiddenField('_template', 'table');

    // Honeypot anti-spam field; legitimate visitors leave this empty.
    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = '_honey';
    honeypot.tabIndex = -1;
    honeypot.autocomplete = 'off';
    honeypot.setAttribute('aria-hidden', 'true');
    honeypot.style.display = 'none';
    contactForm.appendChild(honeypot);
}
