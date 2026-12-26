
document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // 1. PRELOADER
    // =====================================================

    const preloader = document.querySelector(".preloader");

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("hide");
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
            preloader.style.pointerEvents = "none";
        }
    }

    if (preloader) {
        window.addEventListener("load", hidePreloader, { once: true });

        // Safety fallback: never keep the website blocked.
        setTimeout(hidePreloader, 1800);
    }


    // =====================================================
    // 2. MOBILE NAVIGATION
    // =====================================================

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

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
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


    // =====================================================
    // 3. HEADER SCROLL EFFECT
    // =====================================================

    const header = document.querySelector(".header");

    function updateHeader() {

        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 40);
        }
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();


    // =====================================================
    // 4. ACTIVE NAVIGATION LINK
    // =====================================================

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


    // =====================================================
    // 5. SMOOTH SCROLLING
    // =====================================================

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


    // =====================================================
    // 6. REVEAL ANIMATION
    // =====================================================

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


    // =====================================================
    // 7. PROFILE IMAGE FALLBACK
    // =====================================================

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


    // =====================================================
    // 8. AUTOMATIC COPYRIGHT YEAR
    // =====================================================

    document.querySelectorAll(
        "#current-year, .current-year"
    ).forEach(element => {

        element.textContent = new Date().getFullYear();
    });


    // =====================================================
    // 9. BACK TO TOP
    // =====================================================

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


    // =====================================================
    // 10. DYNAMIC CV PDF GENERATOR
    // =====================================================

    const downloadButtons = document.querySelectorAll(
        "#download-cv, #download-cv-hero"
    );


    // LOAD HTML2PDF
    function loadHtml2Pdf() {

        return new Promise((resolve, reject) => {

            if (typeof window.html2pdf === "function") {
                resolve();
                return;
            }

            const existingScript = document.querySelector(
                'script[data-html2pdf="true"]'
            );

            if (existingScript) {

                if (existingScript.dataset.loaded === "true") {
                    resolve();
                    return;
                }

                existingScript.addEventListener("load", resolve, {
                    once: true
                });

                existingScript.addEventListener("error", reject, {
                    once: true
                });

                return;
            }

            const script = document.createElement("script");

            script.src =
                "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.2/html2pdf.bundle.min.js";

            script.dataset.html2pdf = "true";

            script.onload = () => {
                script.dataset.loaded = "true";
                resolve();
            };

            script.onerror = reject;

            document.head.appendChild(script);
        });
    }


    // READ TEXT
    function getText(element, selector) {

        const target = element.querySelector(selector);

        return target
            ? target.innerText.trim()
            : "";
    }


    // ESCAPE HTML
    function escapeHTML(value) {

        return String(value || "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[character]
        );
    }


    // CLEAN TEXT
    function cleanText(value) {

        return String(value || "")
            .replace(/\s+/g, " ")
            .trim();
    }


    // =====================================================
    // GENERATE CV CONTENT FROM PORTFOLIO
    // =====================================================

    function generateCVContent() {

        const name = cleanText(
            document.querySelector(".hero-name")?.innerText
        ) || "Md. Riazul Islam";

        const role = cleanText(
            document.querySelector(".hero-role-badge h2")?.innerText
        ) || "Software Engineer & AI/ML Researcher";


        // CONTACT
        const email = document.querySelector(
            '.contact-item a[href^="mailto:"]'
        )?.innerText.trim() || "riazul.islam.se@gmail.com";

        const github = document.querySelector(
            '.contact-item a[href*="github.com"]'
        )?.href || "https://github.com/Riaz-se";

        // FIXED LINKEDIN URL
        const linkedin = document.querySelector(
            '.contact-item a[href*="linkedin.com"]'
        )?.href || "https://www.linkedin.com/in/hasan-mahadi-riaz/";


        // ABOUT
        const aboutParagraphs = [
            ...document.querySelectorAll(".about-main > p")
        ]
            .map(p => cleanText(p.innerText))
            .filter(Boolean);


        // SKILLS
        const skills = [
            ...document.querySelectorAll(".skill-card")
        ].map(card => ({

            title: getText(card, "h3"),

            items: [
                ...card.querySelectorAll(".skill-tags span")
            ].map(item => cleanText(item.innerText))

        })).filter(group => group.title && group.items.length);


        // EXPERIENCE
        const experiences = [
            ...document.querySelectorAll(".timeline-item")
        ].map(item => ({

            date: getText(item, ".timeline-date"),

            type: getText(item, ".experience-type"),

            title: getText(item, ".timeline-card h3"),

            company: getText(item, ".timeline-card h4"),

            duties: [
                ...item.querySelectorAll(".experience-list li")
            ].map(li => cleanText(li.innerText))

        })).filter(item => item.title);


        // PROJECTS
        const projects = [
            ...document.querySelectorAll(".projects-grid .project-card")
        ].map(card => ({

            title: getText(card, ".project-info h3"),

            description: getText(card, ".project-info p"),

            technologies: [
                ...card.querySelectorAll(".project-tags span")
            ].map(tag => cleanText(tag.innerText)),

            link: card.querySelector(
                ".project-info a.project-link"
            )?.href || ""

        })).filter(project => project.title);


        // RESEARCH
        const researchCard = document.querySelector(".research-card");

        const research = researchCard ? {

            title: getText(researchCard, ".research-content h3"),

            description: getText(researchCard, ".research-content p"),

            status: getText(researchCard, ".research-status"),

            foundations: [
                ...researchCard.querySelectorAll(".research-tags span")
            ].map(item => cleanText(item.innerText)),

            references: [
                ...researchCard.querySelectorAll(".reference-list li")
            ].map(item => cleanText(item.innerText)),

            link: researchCard.querySelector(
                'a[href*="github.com"]'
            )?.href || ""

        } : null;


        // EDUCATION
        const education = [
            ...document.querySelectorAll(".education-card")
        ].map(card => ({

            year: getText(card, ".education-year"),

            degree: getText(card, "h3"),

            institution: getText(card, "h4"),

            subject: getText(card, "p")

        })).filter(item => item.degree);


        // TRAINING
        const training = [
            ...document.querySelectorAll(".training-item")
        ].map(item => ({

            title: getText(item, "h4"),

            institution: getText(item, "p"),

            date: getText(item, "small")

        })).filter(item => item.title);


        // SKILLS HTML
        const skillsHTML = skills.map(group => `
            <div class="skill-group">

                <strong>${escapeHTML(group.title)}</strong>

                <span>
                    ${escapeHTML(group.items.join(" · "))}
                </span>

            </div>
        `).join("");


        // EXPERIENCE HTML
        const experienceHTML = experiences.map(item => `
            <div class="experience-item">

                <div class="item-heading">

                    <div>
                        <h3>${escapeHTML(item.title)}</h3>

                        <div class="company">
                            ${escapeHTML(item.company)}
                        </div>
                    </div>

                    <span class="date">
                        ${escapeHTML(item.date)}
                    </span>

                </div>

                ${item.type ? `
                    <div class="experience-type">
                        ${escapeHTML(item.type)}
                    </div>
                ` : ""}

                <ul>
                    ${item.duties.map(duty => `
                        <li>${escapeHTML(duty)}</li>
                    `).join("")}
                </ul>

            </div>
        `).join("");


        // PROJECTS HTML
        const projectsHTML = projects.map(project => `
            <div class="project-item">

                <h3>${escapeHTML(project.title)}</h3>

                <p>${escapeHTML(project.description)}</p>

                <div class="technology">
                    <strong>Technologies:</strong>
                    ${escapeHTML(project.technologies.join(" · "))}
                </div>

                ${project.link ? `
                    <div class="project-url">
                        ${escapeHTML(project.link)}
                    </div>
                ` : ""}

            </div>
        `).join("");


        // RESEARCH HTML
        const researchHTML = research && research.title ? `
            <div class="research-item">

                <h3>${escapeHTML(research.title)}</h3>

                <p>${escapeHTML(research.description)}</p>

                <p>
                    <strong>Status:</strong>
                    ${escapeHTML(research.status)}
                </p>

                <p>
                    <strong>Theoretical Foundations:</strong>
                    ${escapeHTML(research.foundations.join(" · "))}
                </p>

                ${research.references.length ? `
                    <p>
                        <strong>References:</strong>
                        ${escapeHTML(research.references.join(" | "))}
                    </p>
                ` : ""}

                ${research.link ? `
                    <p class="project-url">
                        ${escapeHTML(research.link)}
                    </p>
                ` : ""}

            </div>
        ` : "";


        // EDUCATION HTML
        const educationHTML = education.map(item => `
            <div class="education-item">

                <div class="item-heading">

                    <h3>${escapeHTML(item.degree)}</h3>

                    <span class="date">
                        ${escapeHTML(item.year)}
                    </span>

                </div>

                <div class="company">
                    ${escapeHTML(item.institution)}
                </div>

                <p>${escapeHTML(item.subject)}</p>

            </div>
        `).join("");


        // TRAINING HTML
        const trainingHTML = training.map(item => `
            <div class="training-item">

                <h3>${escapeHTML(item.title)}</h3>

                <p>${escapeHTML(item.institution)}</p>

                <span class="date">
                    ${escapeHTML(item.date)}
                </span>

            </div>
        `).join("");


        // SUMMARY HTML
        const summaryHTML = aboutParagraphs.map(paragraph => `
            <p>${escapeHTML(paragraph)}</p>
        `).join("");


        // FINAL CV HTML
        return `
            <div id="generated-cv">

                <header class="cv-header">

                    <h1>${escapeHTML(name)}</h1>

                    <h2>${escapeHTML(role)}</h2>

                    <div class="contact-line">

                        <span>${escapeHTML(email)}</span>

                        <span>${escapeHTML(github)}</span>

                        <span>${escapeHTML(linkedin)}</span>

                    </div>

                </header>


                <section class="cv-section">

                    <h2 class="section-title">
                        PROFESSIONAL SUMMARY
                    </h2>

                    ${summaryHTML}

                </section>


                <section class="cv-section">

                    <h2 class="section-title">
                        TECHNICAL SKILLS
                    </h2>

                    <div class="skills-container">
                        ${skillsHTML}
                    </div>

                </section>


                <section class="cv-section">

                    <h2 class="section-title">
                        PROFESSIONAL EXPERIENCE
                    </h2>

                    ${experienceHTML}

                </section>


                <section class="cv-section">

                    <h2 class="section-title">
                        SELECTED PROJECTS
                    </h2>

                    ${projectsHTML}

                </section>


                ${researchHTML ? `

                    <section class="cv-section">

                        <h2 class="section-title">
                            RESEARCH
                        </h2>

                        ${researchHTML}

                    </section>

                ` : ""}


                <section class="cv-section">

                    <h2 class="section-title">
                        EDUCATION
                    </h2>

                    ${educationHTML}

                </section>


                <section class="cv-section">

                    <h2 class="section-title">
                        CERTIFICATIONS & TRAINING
                    </h2>

                    <div class="training-container">
                        ${trainingHTML}
                    </div>

                </section>


                <footer class="cv-footer">
                    ${escapeHTML(name)} · Professional Curriculum Vitae
                </footer>

            </div>
        `;
    }


    // =====================================================
    // 11. CREATE AND OPEN PDF
    // =====================================================

    async function downloadDynamicCV(button) {

        if (button.dataset.generating === "true") return;

        button.dataset.generating = "true";

        const originalHTML = button.innerHTML;

        button.disabled = true;
        button.style.opacity = "0.65";
        button.innerHTML = "Generating CV...";


        // OPEN TAB IMMEDIATELY
        const pdfWindow = window.open("", "_blank");

        if (!pdfWindow) {

            alert(
                "Please allow pop-ups for this website to open your CV."
            );

            button.disabled = false;
            button.style.opacity = "";
            button.innerHTML = originalHTML;
            button.dataset.generating = "false";

            return;
        }


        pdfWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Generating CV...</title>

                <style>
                    body {
                        font-family: Arial, sans-serif;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        min-height: 100vh;
                        color: #333;
                    }
                </style>

            </head>

            <body>
                <p>Generating your professional CV...</p>
            </body>
            </html>
        `);

        pdfWindow.document.close();


        let cvElement = null;
        let style = null;

        try {

            // LOAD PDF LIBRARY
            await loadHtml2Pdf();


            // CREATE TEMPORARY CV ELEMENT
            cvElement = document.createElement("div");

            cvElement.innerHTML = generateCVContent();

            const cv = cvElement.firstElementChild;

            cvElement.style.cssText = `
                position: fixed;
                left: -10000px;
                top: 0;
                width: 794px;
                z-index: -1;
            `;

            document.body.appendChild(cvElement);


            // =================================================
            // CV DESIGN - WHITE, BLACK & GREY
            // =================================================

            style = document.createElement("style");

            style.id = "dynamic-cv-styles";

            style.textContent = `

                #generated-cv {
                    width: 794px;
                    box-sizing: border-box;
                    padding: 38px 52px;
                    background: #ffffff;
                    color: #222222;
                    font-family: Arial, Helvetica, sans-serif;
                    font-size: 10.5px;
                    line-height: 1.45;
                }

                #generated-cv * {
                    box-sizing: border-box;
                    box-shadow: none !important;
                    text-shadow: none !important;
                }


                /* HEADER */

                #generated-cv .cv-header {
                    text-align: center;
                    padding-bottom: 13px;
                    border-bottom: 2px solid #222222;
                    margin-bottom: 15px;
                }

                #generated-cv .cv-header h1 {
                    font-size: 27px;
                    font-weight: 800;
                    color: #111111;
                    margin: 0 0 4px;
                    letter-spacing: 0.3px;
                }

                #generated-cv .cv-header h2 {
                    font-size: 13px;
                    color: #333333;
                    font-weight: 600;
                    margin: 0 0 8px;
                }

                #generated-cv .contact-line {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 4px 12px;
                    font-size: 8.5px;
                    color: #444444;
                    overflow-wrap: anywhere;
                }


                /* SECTION SPACING */

                #generated-cv .cv-section {
                    margin: 0 0 12px;
                    padding: 0;
                    background: #ffffff !important;
                }

                #generated-cv .section-title {
                    font-size: 12px;
                    font-weight: 800;
                    color: #111111;
                    letter-spacing: 0.55px;
                    border-bottom: 1px solid #999999;
                    padding: 0 0 4px;
                    margin: 0 0 7px;
                }

                #generated-cv p {
                    color: #333333;
                    margin: 3px 0 5px;
                    text-align: justify;
                    line-height: 1.45;
                }


                /* SKILLS */

                #generated-cv .skills-container {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 6px 18px;
                }

                #generated-cv .skill-group {
                    display: flex;
                    flex-direction: column;
                    gap: 1px;
                    background: transparent !important;
                    padding: 0 !important;
                    border: none !important;
                }

                #generated-cv .skill-group strong {
                    color: #111111;
                    font-size: 9.5px;
                }

                #generated-cv .skill-group span {
                    color: #444444;
                    font-size: 9px;
                }


                /* CONTENT ITEMS */

                #generated-cv .experience-item,
                #generated-cv .project-item,
                #generated-cv .education-item,
                #generated-cv .research-item {
                    margin: 0 0 9px;
                    padding: 0;
                    background: #ffffff !important;
                    border: none !important;
                    box-shadow: none !important;
                    break-inside: avoid;
                    page-break-inside: avoid;
                }

                #generated-cv .item-heading {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    gap: 10px;
                }

                #generated-cv h3 {
                    font-size: 10.5px;
                    color: #111111;
                    font-weight: 700;
                    margin: 0 0 2px;
                }

                #generated-cv .company {
                    font-weight: 600;
                    font-size: 9.5px;
                    color: #333333;
                    margin: 1px 0;
                }

                #generated-cv .date {
                    font-size: 8.5px;
                    color: #444444;
                    white-space: normal;
                    text-align: right;
                }

                #generated-cv .experience-type {
                    color: #555555;
                    font-size: 8px;
                    font-weight: 600;
                    margin: 2px 0;
                }

                #generated-cv ul {
                    margin: 4px 0 0;
                    padding-left: 16px;
                }

                #generated-cv li {
                    color: #333333;
                    margin-bottom: 2px;
                    padding-left: 1px;
                    text-align: justify;
                }

                #generated-cv .technology {
                    font-size: 8.5px;
                    color: #444444;
                    margin-top: 3px;
                }

                #generated-cv .project-url {
                    color: #444444;
                    font-size: 8px;
                    overflow-wrap: anywhere;
                    margin-top: 3px;
                }


                /* CERTIFICATIONS & TRAINING */

                #generated-cv .training-container {
                    display: block;
                    width: 100%;
                    background: #ffffff !important;
                    border: none !important;
                    padding: 0 !important;
                    margin: 0 !important;
                }

                #generated-cv .training-item {
                    display: block;
                    width: 100%;
                    background: #ffffff !important;
                    color: #222222 !important;
                    border: none !important;
                    border-bottom: 1px solid #dddddd !important;
                    border-radius: 0 !important;
                    box-shadow: none !important;
                    padding: 0 0 6px !important;
                    margin: 0 0 7px !important;
                    break-inside: avoid;
                    page-break-inside: avoid;
                }

                #generated-cv .training-item:last-child {
                    border-bottom: none !important;
                    margin-bottom: 0 !important;
                }

                #generated-cv .training-item h3 {
                    display: block;
                    color: #111111 !important;
                    background: transparent !important;
                    font-size: 10px;
                    font-weight: 700;
                    margin: 0 0 2px !important;
                    padding: 0 !important;
                    border: none !important;
                }

                #generated-cv .training-item p {
                    color: #444444 !important;
                    background: transparent !important;
                    font-size: 9px;
                    margin: 0 0 2px !important;
                    padding: 0 !important;
                    border: none !important;
                }

                #generated-cv .training-item .date {
                    display: block;
                    color: #555555 !important;
                    background: transparent !important;
                    font-size: 8.5px;
                    text-align: left !important;
                    padding: 0 !important;
                    margin: 0 !important;
                    border: none !important;
                }

                #generated-cv .training-item span,
                #generated-cv .training-item strong,
                #generated-cv .training-item small {
                    color: #444444 !important;
                    background: transparent !important;
                    border: none !important;
                    box-shadow: none !important;
                }

                #generated-cv .training-item::before,
                #generated-cv .training-item::after {
                    display: none !important;
                    content: none !important;
                }

                #generated-cv .training-item * {
                    background-image: none !important;
                    box-shadow: none !important;
                    text-shadow: none !important;
                }


                /* FOOTER */

                #generated-cv .cv-footer {
                    border-top: 1px solid #cccccc;
                    padding-top: 6px;
                    margin-top: 10px;
                    text-align: center;
                    color: #666666;
                    font-size: 8px;
                    background: #ffffff !important;
                }

            `;

            document.head.appendChild(style);


            // PDF SETTINGS
            const options = {

                margin: [7, 0, 7, 0],

                filename: "Md-Riazul-Islam-CV.pdf",

                image: {
                    type: "jpeg",
                    quality: 0.98
                },

                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    backgroundColor: "#ffffff",
                    scrollX: 0,
                    scrollY: 0
                },

                jsPDF: {
                    unit: "mm",
                    format: "a4",
                    orientation: "portrait",
                    compress: true
                },

                pagebreak: {
                    mode: ["css", "legacy"],
                    avoid: [
                        ".experience-item",
                        ".project-item",
                        ".education-item",
                        ".training-item",
                        ".research-item"
                    ]
                }
            };


            // GENERATE PDF
            const pdfBlob = await html2pdf()
                .set(options)
                .from(cv)
                .outputPdf("blob");


            // OPEN PDF
            const pdfURL = URL.createObjectURL(pdfBlob);

            pdfWindow.location.href = pdfURL;

            // Give the browser time to load the PDF.
            setTimeout(() => {
                URL.revokeObjectURL(pdfURL);
            }, 60000);


        } catch (error) {

            console.error("CV generation failed:", error);

            if (pdfWindow && !pdfWindow.closed) {

                pdfWindow.document.body.innerHTML = `
                    <div style="
                        font-family: Arial, sans-serif;
                        padding: 40px;
                        text-align: center;
                    ">
                        <h2>Unable to generate CV</h2>
                        <p>Please check your internet connection and try again.</p>
                    </div>
                `;
            }

            alert(
                "CV generation failed. Please check your internet connection and try again."
            );

        } finally {

            if (cvElement && cvElement.parentNode) {
                cvElement.remove();
            }

            if (style && style.parentNode) {
                style.remove();
            }

            button.disabled = false;
            button.style.opacity = "";
            button.innerHTML = originalHTML;
            button.dataset.generating = "false";
        }
    }


    // =====================================================
    // 12. DOWNLOAD CV BUTTON EVENTS
    // =====================================================

    downloadButtons.forEach(button => {

        button.addEventListener("click", () => {
            downloadDynamicCV(button);
        });
    });


    console.log("Portfolio initialized successfully.");

});
