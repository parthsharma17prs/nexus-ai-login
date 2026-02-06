document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const formContent = document.getElementById('formContent');
    const processingView = document.getElementById('processingView');
    const successView = document.getElementById('successView');
    const loginCard = document.getElementById('loginCard');

    // Slider Logic
    const slider = document.getElementById('slider');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const slideCount = 3;

    function moveToSlide(index) {
        slider.style.transform = `translateX(-${index * (100 / slideCount)}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slideCount;
        moveToSlide(next);
    }

    // Auto slide every 4 seconds
    let slideInterval = setInterval(nextSlide, 4000);

    // Handle form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Switch to processing state
        formContent.classList.add('hidden');
        processingView.classList.remove('hidden');

        // Simulate authentication process
        setTimeout(() => {
            // Switch to success state
            processingView.classList.add('hidden');
            successView.classList.remove('hidden');

            // Trigger Confetti
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#1e4bd3', '#ffa94d', '#63e6be', '#ffd43b', '#ff6b6b', '#845ef7']
            });

            console.log('Login successful');
        }, 2000);
    });

    // Add some subtle parallax or hover effects to the card
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        // Slightly move the background shapes
        const shapes = document.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 20;
            shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });
});
