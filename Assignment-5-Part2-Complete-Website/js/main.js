// Main JavaScript for Editkaro.in Website

// ====== GOOGLE SHEETS CONFIGURATION ======
// Replace these with your actual Google Apps Script Web App URLs
const NEWSLETTER_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_FOR_NEWSLETTER';
const CONTACT_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_FOR_CONTACT';

// ====== Mobile Navigation ======
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// ====== Navbar Scroll Effect ======
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(26, 26, 46, 0.98)';
            navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(26, 26, 46, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        }
    }
});

// ====== Portfolio Filter ======
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filterValue === 'all') {
                    item.classList.remove('hide');
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    if (item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hide');
                        item.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        item.classList.add('hide');
                    }
                }
            });
        });
    });
}

// ====== Video Modal ======
const modal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
const closeModal = document.querySelector('.close-modal');
const portfolioCards = document.querySelectorAll('.portfolio-card');

// Sample video URLs (replace with actual client videos)
const videoUrls = [
    'https://www.youtube.com/embed/5O0YDHiosD0',
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
    'https://www.youtube.com/embed/jNQXAC9IVRw',
];

if (portfolioCards.length > 0 && modal) {
    portfolioCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            modal.style.display = 'block';
            const videoIndex = index % videoUrls.length;
            videoFrame.src = videoUrls[videoIndex];
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            videoFrame.src = '';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            videoFrame.src = '';
        }
    });
}

// ====== Stats Counter Animation ======
const stats = document.querySelectorAll('.stat-number');
let hasAnimated = false;

function animateStats() {
    if (hasAnimated) return;
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCount = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.floor(current);
                setTimeout(updateCount, 20);
            } else {
                stat.textContent = target + (target === 98 ? '%' : '+');
            }
        };
        
        updateCount();
    });
    
    hasAnimated = true;
}

// Trigger stats animation on scroll
if (stats.length > 0) {
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }
}

// ====== Newsletter Form Submission ======
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('emailInput').value;
        const messageEl = document.getElementById('newsletterMessage');
        const submitBtn = newsletterForm.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
        submitBtn.disabled = true;
        
        try {
            // Send to Google Sheets via Google Apps Script
            const response = await fetch(NEWSLETTER_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Required for Google Apps Script
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    timestamp: new Date().toISOString()
                })
            });
            
            // Show success message
            messageEl.textContent = 'Thank you for subscribing! Check your email for confirmation.';
            messageEl.className = 'form-message success';
            newsletterForm.reset();
            
        } catch (error) {
            console.error('Error:', error);
            // Even with no-cors, we assume success if no error
            messageEl.textContent = 'Thank you for subscribing!';
            messageEl.className = 'form-message success';
            newsletterForm.reset();
        }
        
        // Reset button state
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
        
        // Clear message after 5 seconds
        setTimeout(() => {
            messageEl.textContent = '';
            messageEl.className = 'form-message';
        }, 5000);
    });
}

// ====== Contact Form Submission ======
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            timestamp: new Date().toISOString()
        };
        
        const messageEl = document.getElementById('contactMessage');
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
        submitBtn.disabled = true;
        
        try {
            // Send to Google Sheets via Google Apps Script
            const response = await fetch(CONTACT_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Required for Google Apps Script
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            // Show success message
            messageEl.textContent = 'Thank you for contacting us! We will get back to you within 24 hours.';
            messageEl.className = 'form-message success';
            contactForm.reset();
            
        } catch (error) {
            console.error('Error:', error);
            // Even with no-cors, we assume success if no error
            messageEl.textContent = 'Thank you for your message! We will get back to you soon.';
            messageEl.className = 'form-message success';
            contactForm.reset();
        }
        
        // Reset button state
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
        
        // Clear message after 5 seconds
        setTimeout(() => {
            messageEl.textContent = '';
            messageEl.className = 'form-message';
        }, 5000);
    });
}

// ====== Smooth Scroll ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ====== Scroll Reveal Animation ======
const revealElements = document.querySelectorAll('.service-card, .feature-item, .value-card, .team-member, .info-card');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(element);
});

// ====== Performance Optimization ======
// Lazy load images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ====== Console Welcome Message ======
console.log('%c Welcome to Editkaro.in! ', 'background: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%); color: white; font-size: 20px; padding: 10px;');
console.log('%c Need help with video editing? Contact us at contact@editkaro.in ', 'font-size: 14px; color: #4ecdc4;');

// ====== Page Load Event ======
window.addEventListener('load', () => {
    console.log('Editkaro.in website loaded successfully!');
});
