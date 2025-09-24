document.addEventListener('DOMContentLoaded', function() {
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Department cards hover effect
    const departmentCards = document.querySelectorAll('.department-card');
    departmentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.querySelector('.department-overlay').style.opacity = '1';
        });
        card.addEventListener('mouseleave', function() {
            this.querySelector('.department-overlay').style.opacity = '0.8';
        });
    });

    // Testimonial slider
    let currentTestimonial = 0;
    const testimonials = [
        {
            content: "The care I received at MediCare was exceptional. The doctors were attentive and the staff was very supportive.",
            name: "John Smith",
            role: "Cardiac Patient",
            image: "Images/patient1.jpg"
        },
        {
            content: "I'm grateful for the excellent treatment and care provided by the team at MediCare. They made my recovery smooth and comfortable.",
            name: "Sarah Johnson",
            role: "Neurology Patient",
            image: "Images/patient2.jpg"
        },
        {
            content: "The facilities are modern and the staff is professional. I would recommend MediCare to anyone seeking quality healthcare.",
            name: "Michael Brown",
            role: "Orthopedic Patient",
            image: "Images/patient3.jpg"
        }
    ];

    function updateTestimonial() {
        const testimonialCard = document.querySelector('.testimonial-card');
        const current = testimonials[currentTestimonial];
        
        // Fade out
        testimonialCard.style.opacity = '0';
        testimonialCard.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            testimonialCard.innerHTML = `
                <div class="testimonial-content">
                    <p>"${current.content}"</p>
                </div>
                <div class="testimonial-author">
                    <img src="${current.image}" alt="${current.name}">
                    <div>
                        <h4>${current.name}</h4>
                        <p>${current.role}</p>
                    </div>
                </div>
            `;
            
            // Fade in
            testimonialCard.style.opacity = '1';
            testimonialCard.style.transform = 'translateY(0)';
        }, 500);

        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    }

    // Update testimonial every 5 seconds
    setInterval(updateTestimonial, 5000);

    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .department-card, .testimonial-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial animation state
    document.querySelectorAll('.feature-card, .department-card, .testimonial-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.5s ease';
    });

    // Listen for scroll events
    window.addEventListener('scroll', animateOnScroll);
    // Initial check
    animateOnScroll();

    // Add hover effect to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add click effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}); 