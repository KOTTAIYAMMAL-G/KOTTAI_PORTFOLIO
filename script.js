
/* ==========================================
   KOTTAIYAMMAL G - PORTFOLIO JAVASCRIPT
========================================== */


/* 1. TYPING ANIMATION */

const roles = [
    "Computer Science Student",
    "Data Analytics Enthusiast",
    "Power BI Learner",
    "Tech Enthusiast",
    "Creative Thinker"
];

const roleElement = document.querySelector(".home-content h2");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!roleElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    roleElement.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (roleElement) {
    typeEffect();
}


/* 2. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .education-card, " +
    ".skill-card, .internship-card, .project-card, " +
    ".certificate-card, .achievement-card, .contact-content"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active-reveal");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("active-reveal");
    });

}


/* 3. ACTIVE NAVBAR HIGHLIGHTING */

const navbar = document.querySelector(".header");

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(
    ".nav-links a, .menu-item"
);
function updateActiveNav() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);



/* =========================================
   MOBILE DASHBOARD NAVIGATION
========================================= */

const dashboardToggle = document.getElementById(
    "mobileDashboardToggle"
);

const mobileDashboard = document.getElementById(
    "mobileDashboard"
);

const dashboardClose = document.getElementById(
    "dashboardClose"
);

function openMobileDashboard() {
    if (!mobileDashboard || !dashboardToggle) return;

    mobileDashboard.classList.add("active");
    dashboardToggle.setAttribute("aria-expanded", "true");

    document.body.style.overflow = "hidden";
}

function closeMobileDashboard() {
    if (!mobileDashboard || !dashboardToggle) return;

    mobileDashboard.classList.remove("active");
    dashboardToggle.setAttribute("aria-expanded", "false");

    document.body.style.overflow = "";
}

if (dashboardToggle && mobileDashboard && dashboardClose) {

    dashboardToggle.addEventListener("click", () => {
        const isOpen = mobileDashboard.classList.contains("active");

        if (isOpen) {
            closeMobileDashboard();
        } else {
            openMobileDashboard();
        }
    });

    dashboardClose.addEventListener(
        "click",
        closeMobileDashboard
    );

    // Close popup after selecting a section
    mobileDashboard
        .querySelectorAll(".dashboard-item")
        .forEach((item) => {
            item.addEventListener("click", () => {
                closeMobileDashboard();
            });
        });

    // Close popup using Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileDashboard();
        }
    });

}



/* 5. BACK TO TOP */

const backToTop = document.querySelector(".footer a");

if (backToTop) {

    backToTop.addEventListener("click", (event) => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* 6. NAVBAR SHADOW ON SCROLL */

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* 7. CERTIFICATE AND ACHIEVEMENT IMAGE PREVIEW */

// Open certificate or achievement image
function openCertificate(imageSource) {

    const lightbox = document.getElementById("certificateLightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    if (!lightbox || !lightboxImage) {
        console.error("Certificate lightbox HTML not found!");
        return;
    }

    lightboxImage.src = imageSource;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}


// Close certificate or achievement image
function closeCertificate() {

    const lightbox = document.getElementById("certificateLightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("active");

    lightboxImage.src = "";

    document.body.style.overflow = "";

}


// Close using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeCertificate();
    }

});


console.log("Kottaiyammal Portfolio Loaded Successfully!");

/* 8. COSMIC INTRO - EVERY PAGE OPEN */

const cosmicIntro = document.getElementById("cosmicIntro");
const introSkip = document.getElementById("introSkip");

if (cosmicIntro) {

    document.body.style.overflow = "hidden";

    function closeCosmicIntro() {
        if (cosmicIntro.classList.contains("intro-hidden")) return;

        cosmicIntro.classList.add("intro-hidden");
        document.body.style.overflow = "";
    }

    const introTimer = setTimeout(closeCosmicIntro, 3800);

    if (introSkip) {
        introSkip.addEventListener("click", () => {
            clearTimeout(introTimer);
            closeCosmicIntro();
        });
    }
}

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const openMenu = document.getElementById("openMenu");

function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
}

function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
}

openMenu.addEventListener("click", openSidebar);

overlay.addEventListener("click", closeSidebar);

// Close after clicking a menu link
document.querySelectorAll(".menu-item").forEach(item => {
    item.addEventListener("click", function() {

        document.querySelectorAll(".menu-item")
            .forEach(link => link.classList.remove("active"));

        this.classList.add("active");

        closeSidebar();
    });
});

/* SCROLL REVEAL EFFECT */
document.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll(`
        section:not(.home) h2,
        section:not(.home) h3,
        section:not(.home) p,
        section:not(.home) article,
        section:not(.home) [class*="card"]
    `);

    elements.forEach(element => {
        element.classList.add("scroll-reveal");
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elements.forEach(element => {
        observer.observe(element);
    });

});
