window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    navbar.classList.toggle("sticky", window.scrollY > 50);

});



/* ========================= */
/* SMOOTH SCROLL EFFECT */
/* ========================= */

document.querySelectorAll('a[href="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});



/* ========================= */
/* FADE IN ANIMATION */
/* ========================= */

const fadeElements = document.querySelectorAll(
    ".collection-card, .gallery-grid img, .why-card, .contact-box, .about-image, .about-text"
);


const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0px)";

        }

    });

}, {
    threshold: 0.2
});



fadeElements.forEach((el) => {

    el.style.opacity = "0";

    el.style.transform = "translateY(40px)";

    el.style.transition = "all 0.8s ease";

    observer.observe(el);

});



/* ========================= */
/* HERO BUTTON EFFECT */
/* ========================= */

const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .nav-btn"
);

buttons.forEach((btn) => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.05)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});



/* ========================= */
/* IMAGE HOVER SHADOW */
/* ========================= */

const images = document.querySelectorAll(".gallery-grid img");

images.forEach((img) => {

    img.addEventListener("mouseenter", () => {

        img.style.boxShadow = "0 20px 40px rgba(0,0,0,0.2)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.boxShadow = "none";

    });

});



/* ========================= */
/* CONSOLE MESSAGE 😂🔥 */
/* ========================= */

console.log(
    "Uncle Lekan Furniture Website Loaded Successfully 🚀"
);