
/* =========================================================
   MD. RIAZUL ISLAM — PORTFOLIO JAVASCRIPT
   Navigation, Animations & CV Preview
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. PRELOADER
    const preloader = document.querySelector(".preloader");

    if (preloader) {
        window.addEventListener("load", () => {
            preloader.classList.add("hide");
        });

        setTimeout(() => {
            preloader.classList.add("hide");
        }, 2500);
    }


    // 2. MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu, .nav-links");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", event => {
            if (
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // 3. HEADER SCROLL EFFECT
    const header = document.querySelector(".header");

    function updateHeader() {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 40);
        }
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();


    // 4. ACTIVE NAVIGATION LINK
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(
        ".nav-link, .nav-links a"
    );

    function updateActiveLink() {
        let currentSection = "";

        sections.forEach(section => {
            const top = section.offsetTop - 150;
            const bottom = top + section.offsetHeight;

            if (
                window.scrollY >= top &&
                window.scrollY < bottom
            ) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${currentSection}` &&
                currentSection !== ""
            );
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();


    // 5. SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // 6. REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".reveal, [data-reveal]"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("active");
        });
    }


    // 7. PROFILE IMAGE FALLBACK
    document.querySelectorAll(
        ".profile-image, .profile-img"
    ).forEach(img => {
        img.addEventListener("error", function () {
            if (this.dataset.fallbackApplied) return;

            this.dataset.fallbackApplied = "true";

            const fallback = document.createElement("div");

            fallback.textContent = "RI";

            fallback.style.cssText = `
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                background: linear-gradient(135deg, #2563EB, #22D3EE);
                color: #FFFFFF;
                font-size: 4rem;
                font-weight: 900;
            `;

            this.replaceWith(fallback);
        });
    });


    // 8. AUTOMATIC COPYRIGHT YEAR
    document.querySelectorAll(
        "#current-year, .current-year"
    ).forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    // 9. BACK TO TOP
    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {
        window.addEventListener("scroll", () => {
            backToTop.classList.toggle(
                "show",
                window.scrollY > 450
            );
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // 10. OPEN CV PREVIEW IN A NEW TAB
    const downloadButtons = document.querySelectorAll(
        "#download-cv, #download-cv-hero"
    );

    downloadButtons.forEach(button => {
        button.addEventListener("click", () => {
            const cvWindow = window.open(
                "cv.html",
                "_blank"
            );

            if (!cvWindow) {
                alert(
                    "Please allow pop-ups for this website to open your CV."
                );
            }
        });
    });


    console.log("Portfolio initialized successfully.");
});
