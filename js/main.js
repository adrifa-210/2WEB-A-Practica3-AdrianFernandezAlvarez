// Hamburger menu: JS only toggles the `menu-open` class on <body>
// and updates accessibility attributes. All animations are handled by CSS.
(function () {
    "use strict";

    // Hamburger button (three <span>s) and the navigation panel.
    var toggle = document.getElementById("nav-icon");
    var nav = document.getElementById("primary-navigation");

    // If either is missing, do nothing.
    if (!toggle || !nav) return;

    // All menu links (to close it when one is clicked).
    var links = nav.querySelectorAll("a");

    // Media query representing "desktop viewport" (>= 901px).
    var desktopQuery = window.matchMedia("(min-width: 901px)");

    // Returns true if the menu is open (the class lives on <body>).
    function isOpen() {
        return document.body.classList.contains("menu-open");
    }

    // Opens (open=true) or closes (open=false) the menu.
    // The `menu-open` class triggers the CSS transition.
    function setOpen(open) {
        document.body.classList.toggle("menu-open", open);
        // Accessibility: indicate the state and what the button does.
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    // Closes the menu only if it was open (avoids unnecessary work).
    function closeMenu() {
        if (isOpen()) setOpen(false);
    }

    // Button click: toggle open/closed.
    toggle.addEventListener("click", function () {
        setOpen(!isOpen());
    });

    // Click on any menu link: close it (e.g. when jumping to a section).
    links.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // Escape key: close the menu.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });

    // When resizing to desktop with the menu open, close it so it doesn't stay stuck.
    // addEventListener is the modern API; addListener is the legacy fallback.
    if (typeof desktopQuery.addEventListener === "function") {
        desktopQuery.addEventListener("change", function (event) {
            if (event.matches) closeMenu();
        });
    } else {
        desktopQuery.addListener(function (event) {
            if (event.matches) closeMenu();
        });
    }
})();
