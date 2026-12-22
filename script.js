document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (!navbar || !navLinks) return;

    // Highlight the current page

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    navLinks.querySelectorAll("a").forEach(function (link) {

        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }

    });

    // Create the mobile menu button

    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.type = "button";
    menuButton.textContent = "☰ Menu";

    navLinks.id = "site-menu";

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", "site-menu");

    navbar.insertBefore(menuButton, navLinks);
    navbar.classList.add("has-menu");

    function closeMenu() {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰ Menu";
    }

    menuButton.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.textContent =
            isOpen ? "✕ Close" : "☰ Menu";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            navLinks.classList.contains("is-open")) {
            closeMenu();
            menuButton.focus();
        }

    });

});
// Smooth scrolling animations

document.addEventListener("DOMContentLoaded", function () {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        { opacity: 0, transform: "translateY(20px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ],
                    {
                        duration: 700,
                        easing: "ease-out"
                    }
                );

                observer.unobserve(entry.target);

            }

        });

    });

    sections.forEach(function (section) {
        observer.observe(section);
    });

});
