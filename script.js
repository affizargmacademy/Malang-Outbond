document.addEventListener('DOMContentLoaded', () => {
    // Select DOM elements
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const waButton = document.querySelector('.floating-wa');
    const faqQuestions = document.querySelectorAll('.faq-question');

    // Mobile Menu Toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target) && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });

    // Validitas Link WA
    if (waButton) {
        waButton.addEventListener('click', (e) => {
            e.preventDefault();
            const phoneNumber = '6281234567890';
            const message = 'Halo, saya tertarik dengan paket outbound Batu Malang.';
            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });

        // Wiggle Animation
        setInterval(() => {
            waButton.style.animation = 'wiggle 1s ease';
            setTimeout(() => {
                waButton.style.animation = 'floatUp 2s infinite ease-in-out'; // Reset to float
            }, 1000);
        }, 5000);
    }

    // FAQ Handlers
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');

            // Toggle current item
            item.classList.toggle('active');

            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }

            // Close other items (Accordion behavior)
            faqQuestions.forEach(otherQuestion => {
                const otherItem = otherQuestion.parentElement;
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });
        });
    });

    // Reveal on Scroll
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            } else {
                reveals[i].classList.remove('active');
            }
        }
    };
    window.addEventListener('scroll', reveal);
    reveal(); // Trigger on load
});
