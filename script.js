function showMessage() {
    alert("Welcome, Esvar — the future bends toward your ambition.");
}

/* Scroll Fade-In Animation */
const elements = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });

    highlightActiveSection();
});

/* AUTO NAV-LINK HIGHLIGHT */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function highlightActiveSection() {
    let scrollPos = window.scrollY + 150; // small offset for cleaner highlight

    sections.forEach(section => {
        if (
            scrollPos >= section.offsetTop &&
            scrollPos < section.offsetTop + section.offsetHeight
        ) {
            const id = section.getAttribute("id");

            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${id}`) {
                    link.classList.add("active");
                }
            });
        }
    });
}

/* Smooth click scroll (Optional but premium) */
navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        window.scrollTo({
            top: target.offsetTop - 80,
            behavior: "smooth"
        });
    });
});

