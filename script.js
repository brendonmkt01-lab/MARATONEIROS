// Smooth scrolling for anchor links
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

// FAQ Toggle functionality
document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('h3');
    const answer = item.querySelector('p');
    
    // Initially hide answers (optional - remove if you want them always visible)
    // answer.style.display = 'none';
    
    question.addEventListener('click', () => {
        const isVisible = answer.style.display !== 'none';
        
        // Close all other FAQ items
        document.querySelectorAll('.faq-item p').forEach(p => {
            p.style.display = 'none';
        });
        
        // Toggle current item
        answer.style.display = isVisible ? 'none' : 'block';
        
        // Add visual feedback
        item.style.borderColor = isVisible ? '#333' : '#FF3B1F';
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.98)';
        header.style.backdropFilter = 'blur(15px)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.benefit-card, .plan-card, .testimonial-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// WhatsApp button click tracking (optional analytics)
document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
        // Add analytics tracking here if needed
        console.log('WhatsApp button clicked:', link.textContent.trim());
    });
});

// Mobile menu toggle (if needed in future)
function toggleMobileMenu() {
    // Implementation for mobile menu if added later
}

// Form validation (if contact forms are added)
function validateForm(form) {
    // Implementation for form validation if needed
}

// Price calculator (optional feature)
function calculateSavings(planType) {
    const prices = {
        monthly: 19.90,
        twoMonths: 29.90,
        threeMonths: 39.90
    };
    
    const monthlyEquivalent = {
        monthly: prices.monthly,
        twoMonths: prices.twoMonths / 2,
        threeMonths: prices.threeMonths / 3
    };
    
    const savings = {
        twoMonths: (prices.monthly * 2) - prices.twoMonths,
        threeMonths: (prices.monthly * 3) - prices.threeMonths
    };
    
    return {
        price: prices[planType],
        monthlyEquivalent: monthlyEquivalent[planType],
        savings: savings[planType] || 0
    };
}

// Lazy loading for images (performance optimization)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Performance monitoring
window.addEventListener('load', () => {
    // Page load time tracking
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log('Page load time:', loadTime + 'ms');
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// Service Worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}