/* ==========================================================
   PAVAN KHUTE - PORTFOLIO JAVASCRIPT
   Sections:
   1. Theme switcher
   2. Mobile navigation and header
   3. Scroll reveal and hero text
   4. Footer year and cursor glow
   5. Project detail modals
   6. Certificate preview
   7. Resume preview
   8. Contact form and email links
   9. Profile image interaction
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    /* ======================================================
       1. THEME SWITCHER
    ====================================================== */
    const themeToggle = document.getElementById("themeToggle");
    const root = document.documentElement;

    function updateThemeIcon(theme) {
        if (!themeToggle) return;

        const isDark = theme === "dark";
        themeToggle.innerHTML = isDark
            ? '<i class="fas fa-sun" aria-hidden="true"></i>'
            : '<i class="fas fa-moon" aria-hidden="true"></i>';

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light theme" : "Switch to dark theme"
        );
        themeToggle.setAttribute("aria-pressed", String(!isDark));
    }

    let savedTheme = "dark";
    try {
        savedTheme = localStorage.getItem("theme") || "dark";
    } catch (error) {
        // Keep the default dark theme if browser storage is unavailable.
    }

    if (savedTheme !== "light" && savedTheme !== "dark") {
        savedTheme = "dark";
    }

    root.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme =
                root.getAttribute("data-theme") === "dark" ? "light" : "dark";

            root.setAttribute("data-theme", nextTheme);
            updateThemeIcon(nextTheme);

            try {
                localStorage.setItem("theme", nextTheme);
            } catch (error) {
                // Theme still works for this page view if storage is unavailable.
            }
        });
    }

    /* ======================================================
       2. MOBILE NAVIGATION AND HEADER
    ====================================================== */
    const menuButton = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const siteHeader = document.querySelector(".site-header");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", () => {
            // CSS uses .active, so JavaScript must use the same class.
            const isOpen = navLinks.classList.toggle("active");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
            menuButton.innerHTML = isOpen
                ? '<i class="fas fa-times" aria-hidden="true"></i>'
                : '<i class="fas fa-bars" aria-hidden="true"></i>';
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Open navigation menu");
                menuButton.innerHTML =
                    '<i class="fas fa-bars" aria-hidden="true"></i>';
            });
        });
    }

    if (siteHeader) {
        const updateHeader = () => {
            siteHeader.classList.toggle("scrolled", window.scrollY > 18);
        };
        updateHeader();
        window.addEventListener("scroll", updateHeader, { passive: true });
    }

    /* ======================================================
       3. SCROLL REVEAL AND HERO TEXT
    ====================================================== */
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealItems.forEach(item => revealObserver.observe(item));
    } else {
        revealItems.forEach(item => item.classList.add("visible"));
    }

    const roleText = document.getElementById("role-text");
    if (roleText) {
        const roles = ["data", "code", "AI", "creative ideas"];
        let roleIndex = 0;

        window.setInterval(() => {
            roleText.style.opacity = "0";
            window.setTimeout(() => {
                roleIndex = (roleIndex + 1) % roles.length;
                roleText.textContent = roles[roleIndex];
                roleText.style.opacity = "1";
            }, 220);
        }, 1900);
    }

    /* ======================================================
       4. FOOTER YEAR AND OPTIONAL CURSOR GLOW
    ====================================================== */
    const yearElement = document.getElementById("year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    if (window.matchMedia &&
        window.matchMedia("(pointer: fine)").matches) {
        const glow = document.createElement("div");
        glow.className = "cursor-glow";
        document.body.appendChild(glow);

        window.addEventListener("pointermove", event => {
            glow.style.left = `${event.clientX}px`;
            glow.style.top = `${event.clientY}px`;
        }, { passive: true });
    }

    /* ======================================================
       5. PROJECT DETAIL MODALS
    ====================================================== */
    function setupModal({
        modalId,
        openers = [],
        closeButtonIds = [],
        returnFocusId = null
    }) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        const openButtons = openers
            .map(id => document.getElementById(id))
            .filter(Boolean);

        const closeButtons = closeButtonIds
            .map(id => document.getElementById(id))
            .filter(Boolean);

        const openModal = () => {
            modal.classList.add("active");
            document.body.style.overflow = "hidden";
            const closeButton = closeButtons[0];
            if (closeButton) closeButton.focus();
        };

        const closeModal = () => {
            modal.classList.remove("active");
            document.body.style.overflow = "";

            const returnFocus = returnFocusId
                ? document.getElementById(returnFocusId)
                : null;
            if (returnFocus) returnFocus.focus();
        };

        openButtons.forEach(button => {
            button.addEventListener("click", openModal);
            button.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openModal();
                }
            });
        });

        closeButtons.forEach(button => {
            button.addEventListener("click", closeModal);
        });

        modal.addEventListener("click", event => {
            if (event.target === modal) closeModal();
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && modal.classList.contains("active")) {
                closeModal();
            }
        });
    }

    setupModal({
        modalId: "projectModal",
        openers: ["salesProjectCard"],
        closeButtonIds: ["closeProjectModal", "doneSalesModal"],
        returnFocusId: "salesProjectCard"
    });

    setupModal({
        modalId: "rudraxProjectModal",
        openers: ["rudraxProjectCard"],
        closeButtonIds: ["closeRudraxModal", "doneRudraxModal"],
        returnFocusId: "rudraxProjectCard"
    });

    /* ======================================================
       6. CERTIFICATE IMAGE PREVIEW
    ====================================================== */
    const certificateModal = document.getElementById("certificateModal");
    const certificateImage = document.getElementById("certificateImage");
    const certificateTitle = document.getElementById("certificateTitle");
    const closeCertificate = document.getElementById("closeCertificate");

    function closeCertificatePreview() {
        if (!certificateModal) return;

        certificateModal.classList.remove("active");
        document.body.style.overflow = "";

        if (certificateImage) {
            certificateImage.onerror = null;
            certificateImage.removeAttribute("src");
        }
    }

    document.querySelectorAll("[data-certificate]").forEach(button => {
        button.addEventListener("click", () => {
            if (!certificateModal || !certificateImage) return;

            certificateTitle.textContent =
                button.dataset.title || "Certificate Preview";

            certificateImage.onerror = () => {
                alert(
                    "Certificate image could not be loaded. Please check the image path and filename."
                );
                closeCertificatePreview();
            };

            certificateImage.src = button.dataset.certificate;
            certificateModal.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    });

    if (closeCertificate) {
        closeCertificate.addEventListener("click", closeCertificatePreview);
    }

    if (certificateModal) {
        certificateModal.addEventListener("click", event => {
            if (event.target === certificateModal) {
                closeCertificatePreview();
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" &&
            certificateModal?.classList.contains("active")) {
            closeCertificatePreview();
        }
    });

    /* ======================================================
       7. RESUME PREVIEW MODAL
       One listener only; the previous file had duplicate
       handlers for the same View Resume button.
    ====================================================== */
    const viewResumeButton = document.getElementById("viewResumeBtn");
    const resumeModal = document.getElementById("resumePreviewModal");
    const closeResumeButton = document.getElementById("closeResumePreview");
    const resumeFrame = document.getElementById("resumeFrame");

    function closeResumePreview() {
        if (!resumeModal) return;

        resumeModal.classList.remove("active");
        if (resumeFrame) resumeFrame.removeAttribute("src");
        document.body.style.overflow = "";
    }

    if (viewResumeButton && resumeModal && resumeFrame) {
        viewResumeButton.addEventListener("click", event => {
            event.preventDefault();

            const resumePath = viewResumeButton.getAttribute("href");
            resumeFrame.src = `${resumePath}#toolbar=0&navpanes=0&scrollbar=1`;

            resumeModal.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    }

    if (closeResumeButton) {
        closeResumeButton.addEventListener("click", closeResumePreview);
    }

    if (resumeModal) {
        resumeModal.addEventListener("click", event => {
            if (event.target === resumeModal) closeResumePreview();
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" &&
            resumeModal?.classList.contains("active")) {
            closeResumePreview();
        }
    });

    /* ======================================================
       8. CONTACT FORM
       Opens a pre-filled Gmail compose window. This avoids
       depending on the visitor's computer mailto settings.
    ====================================================== */
    const contactForm = document.getElementById("contactForm");
    const receiverEmail = "pavankhute23@gmail.com";

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const name =
                document.getElementById("contactName")?.value.trim() || "";
            const senderEmail =
                document.getElementById("contactEmail")?.value.trim() || "";
            const message =
                document.getElementById("contactMessage")?.value.trim() || "";

            const subject = encodeURIComponent(
                `Portfolio enquiry from ${name || "Website visitor"}`
            );
            const body = encodeURIComponent(
                `Hello Pavan,\n\n${message}\n\nFrom: ${name}\nEmail: ${senderEmail}`
            );

            const gmailUrl =
                `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(receiverEmail)}&su=${subject}&body=${body}`;

            window.open(gmailUrl, "_blank", "noopener,noreferrer");
        });
    }

    /* ======================================================
       9. PROFILE IMAGE INTERACTION
    ====================================================== */
    document.querySelectorAll(".profile-photo-protected").forEach(photo => {
        photo.addEventListener("contextmenu", event => event.preventDefault());
        photo.addEventListener("dragstart", event => event.preventDefault());
        photo.addEventListener("selectstart", event => event.preventDefault());
    });
});
