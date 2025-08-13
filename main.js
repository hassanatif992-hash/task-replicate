// Wait until the page loads
document.addEventListener("DOMContentLoaded", () => {

    // Example: Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href")).scrollIntoView({
                behavior: "smooth"
            });
        });
    });
<script>
    const slides = document.querySelectorAll(".carousel-slide");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");
    const dotsContainer = document.querySelector(".carousel-dots");
    let index = 0;
    let interval;

    // Create dots
    slides.forEach((_, i) => {
        const dot = document.createElement("button");
        if (i === 0) dot.classList.add("active");
        dot.addEventListener("click", () => {
            goToSlide(i);
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".carousel-dots button");

    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));
        slides[i].classList.add("active");
        dots[i].classList.add("active");
    }
const dots = document.querySelectorAll('.carousel-dots .dot');

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    showSlide(index); // Your carousel function
    dots.forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
  });
});

    function goToSlide(i) {
        index = i;
        showSlide(index);
        resetInterval();
    }

    function nextSlide() {
        index = (index + 1) % slides.length;
        showSlide(index);
    }

    function prevSlideFunc() {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    }

    function resetInterval() {
        clearInterval(interval);
        interval = setInterval(nextSlide, 5000);
    }

    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener("click", () => {
        prevSlideFunc();
        resetInterval();
    });

    // Auto-slide
    interval = setInterval(nextSlide, 5000);
</script>

    // Example: New section button click
    const specialBtn = document.querySelector(".extra-section button");
    if (specialBtn) {
        specialBtn.addEventListener("click", () => {
            alert("You clicked the special section button!");
        });
    }

    // Example: Fade-in animation for new section when it comes into view
    const newSection = document.querySelector(".extra-section");
    if (newSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    newSection.classList.add("visible");
                }
            });
        }, { threshold: 0.3 });
        observer.observe(newSection);
    }

});
