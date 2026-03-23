// Handle booking form submission
function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const retreat = document.getElementById('retreat').value;
    const date = document.getElementById('date').value;
    
    // Create mailto link with form data
    const subject = `Yoga Retreat Booking Request - ${retreat}`;
    const body = `Hello,\n\nI would like to book a yoga retreat with the following details:\n\nName: ${name}\nEmail: ${email}\nRetreat Package: ${retreat}\nPreferred Start Date: ${date}\n\nPlease confirm my booking.\n\nThank you!`;
    
    const mailtoLink = `mailto:info@yogaretreat.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoLink;
    
    // Reset form
    setTimeout(() => {
        document.querySelector('form').reset();
    }, 100);
}

// Vlog Category Filter
document.addEventListener('DOMContentLoaded', function() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const vlogCards = document.querySelectorAll('.vlog-card');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const selectedCategory = this.getAttribute('data-category');
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter vlog cards
            vlogCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
});

// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
    }

    // Back to top button
    const btn = document.querySelector('.back-to-top');
    if (btn) {
        btn.classList.toggle('visible', window.scrollY > 400);
    }
});

// Scroll animations - IntersectionObserver
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.gallery-item, .vlog-card, .session-card, .testimonial-item, .retreat-card, .membership-card, .why-item, .class-card').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
});

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-menu').classList.remove('open');
        document.querySelector('.hamburger').classList.remove('active');
    });
});
