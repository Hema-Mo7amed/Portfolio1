/* =========================================================
   IBRAHIM MOHAMED - PORTFOLIO JAVASCRIPT
   Smooth motion, staggered reveals, progress bar
   ========================================================= */

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ================= HEADER ================= */

    const header = document.getElementById("header");

    const handleHeader = () => {
        if (!header) return;

        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", handleHeader, { passive: true });
    handleHeader();


    /* ================= SCROLL PROGRESS ================= */

    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);

    let progressTicking = false;

    const updateProgress = () => {
        const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;

        const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
        progressBar.style.width = `${Math.min(Math.max(ratio, 0), 1) * 100}%`;
        progressTicking = false;
    };


    /* ================= SCROLL REVEAL ================= */

    const revealElements = document.querySelectorAll(
        ".card, .project-card, .title, .main > div"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");

        /* stagger cards that sit side by side in the same row */
        const siblings = Array.from(element.parentElement.children)
            .filter((child) => child.classList.contains("reveal"));

        const index = siblings.indexOf(element);

        if (index > 0) {
            element.style.setProperty(
                "--reveal-delay",
                `${Math.min(index, 5) * 90}ms`
            );
        }
    });

    if ("IntersectionObserver" in window && !reduceMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -60px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach((element) => {
            element.classList.add("active");
        });

    }


    /* ================= ACTIVE NAVIGATION ================= */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        navLinks.forEach((link) => link.classList.remove("active"));

                        const activeLink = document.querySelector(
                            `.nav a[href="#${entry.target.id}"]`
                        );

                        if (activeLink) activeLink.classList.add("active");
                    }
                });
            },
            { threshold: 0.35 }
        );

        sections.forEach((section) => sectionObserver.observe(section));
    }


    /* ================= SMOOTH NAVIGATION ================= */

    navLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const headerHeight = header ? header.offsetHeight : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight +
                1;

            window.scrollTo({
                top: targetPosition,
                behavior: reduceMotion ? "auto" : "smooth"
            });

        });

    });


    /* ================= TYPING EFFECT ================= */

    const profession = document.querySelector(".main h2 span");

    if (profession) {

        const text = profession.textContent.trim();

        if (reduceMotion) {

            profession.textContent = text;

        } else {

            profession.textContent = "";
            profession.classList.add("typing");

            let index = 0;
            const typingSpeed = 55;

            const typeText = () => {
                if (index < text.length) {
                    profession.textContent += text.charAt(index);
                    index++;
                    setTimeout(typeText, typingSpeed);
                } else {
                    profession.classList.remove("typing");
                }
            };

            setTimeout(typeText, 450);
        }
    }


    /* ================= PROJECT CARD TILT ================= */

    const projectCards = document.querySelectorAll(".project-card");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (finePointer && !reduceMotion) {

        projectCards.forEach((card) => {

            card.addEventListener("mousemove", (event) => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -2.2;
                const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 2.2;

                card.style.transform = `
                    translateY(-10px)
                    perspective(1100px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                `;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });

        });
    }


    /* ================= BACK TO TOP ================= */

    const backToTop = document.createElement("button");

    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.id = "backToTop";

    document.body.appendChild(backToTop);

    const updateBackToTop = () => {
        if (window.scrollY > 520) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    };

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "auto" : "smooth"
        });
    });


    /* ================= EXTERNAL LINKS SECURITY ================= */

    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
        link.setAttribute("rel", "noopener noreferrer");
    });


    /* ================= IMAGE FADE-IN ================= */

    document.querySelectorAll("img").forEach((image) => {

        if (!image.hasAttribute("loading")) {
            image.setAttribute("loading", "lazy");
        }

        const revealImage = () => image.classList.add("is-loaded");

        if (image.complete && image.naturalWidth > 0) {
            revealImage();
        } else {
            image.addEventListener("load", revealImage, { once: true });
            image.addEventListener("error", revealImage, { once: true });
        }
    });


    /* ================= SCROLL-LINKED UPDATES ================= */

    const hero = document.querySelector(".main");

    const onScroll = () => {
        if (!progressTicking) {
            progressTicking = true;
            window.requestAnimationFrame(updateProgress);
        }

        if (hero && !reduceMotion && window.innerWidth > 768) {
            const offset = Math.min(window.scrollY, window.innerHeight);
            hero.style.backgroundPositionY = `${offset * 0.18}px`;
        }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();


    /* ================= CURRENT YEAR ================= */

    const footerTitle = document.querySelector(".footer-titel");

    if (footerTitle) {
        const currentYear = new Date().getFullYear();
        footerTitle.innerHTML =
            `Copyright © ${currentYear} <span>Ibrahim Mohamed</span>`;
    }


    /* ================= PAGE LOADED ================= */

    document.body.classList.add("page-loaded");

});
