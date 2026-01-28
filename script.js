// ====================================
// EMAIL FORM HANDLING
// ====================================
const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

emailForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    
    // Validate email
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }
    
    // Store email (in a real application, this would be sent to a server)
    storeEmail(email);
    
    // Show success message
    showMessage('✓ Thank you! We\'ll notify you when we launch.', 'success');
    
    // Reset form
    emailInput.value = '';
    
    // Clear message after 4 seconds
    setTimeout(() => {
        formMessage.textContent = '';
    }, 4000);
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Store email in localStorage (for demonstration)
function storeEmail(email) {
    let emails = JSON.parse(localStorage.getItem('chaiCultureEmails')) || [];
    
    // Check if email already exists
    if (!emails.includes(email)) {
        emails.push(email);
        localStorage.setItem('chaiCultureEmails', JSON.stringify(emails));
    }
}

// Display form message
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.classList.remove('error', 'success');
    formMessage.classList.add(type);
}

// ====================================
// SMOOTH SCROLL BEHAVIOR
// ====================================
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

// ====================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ====================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ====================================
// SOCIAL MEDIA LINK HANDLERS
// ====================================
const socialLinks = {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    linkedin: 'https://linkedin.com'
};

document.querySelectorAll('.social-icon').forEach((icon, index) => {
    const platforms = ['instagram', 'facebook', 'twitter', 'linkedin'];
    const platform = platforms[index] || 'instagram';
    
    // Update href for real social profiles when provided
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        // In a real application, these would be actual profile links
        console.log(`Visiting ${platform}`);
        // window.open(socialLinks[platform], '_blank');
    });
});

// ====================================
// KEYBOARD ACCESSIBILITY
// ====================================
document.addEventListener('keydown', function(e) {
    // Focus on email input when user presses '/'
    if (e.key === '/' && e.target !== emailInput) {
        e.preventDefault();
        emailInput.focus();
    }
});

// ====================================
// SCROLL PERFORMANCE OPTIMIZATION
// ====================================
let ticking = false;

window.addEventListener('scroll', function() {
    if (!ticking) {
        requestAnimationFrame(function() {
            // Add any scroll-dependent logic here
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// ====================================
// PAGE LOAD ANIMATION
// ====================================
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// ====================================
// CONSOLE MESSAGE FOR RECRUITMENT
// ====================================
console.log(
    '%c🎉 Chai Culture - Coming Soon Landing Page 🎉',
    'color: #D4AF37; font-size: 16px; font-weight: bold;'
);
console.log(
    '%cBuilt with ❤️ | HTML5 • CSS3 • Vanilla JavaScript | Mobile Responsive | Accessible Design',
    'color: #8B4513; font-size: 12px;'
);
console.log(
    '%cDesign Philosophy: Royal elegance meets modern simplicity. Premium typography, warm color palette, smooth interactions.',
    'color: #6B6B6B; font-size: 11px;'
);
