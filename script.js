// ===== NEXORA INTRO CONTROLLER =====

document.addEventListener("DOMContentLoaded", () => {

    const intro = document.querySelector(".intro-screen");

    if (!intro) return;

    if (sessionStorage.getItem("nexoraIntroShown")) {
        intro.remove();
        return;
    }

    const progress = document.querySelector(".loader-progress");
    const percent = document.getElementById("loading-percent");

    let loading = 0;
    let introClosed = false;
    let loader;

    function openWebsite() {

        if (introClosed) return;

        introClosed = true;
        clearInterval(loader);

        intro.classList.add("intro-hide");

        setTimeout(() => {
            intro.remove();
            sessionStorage.setItem("nexoraIntroShown", "yes");
        }, 900);
    }

    loader = setInterval(() => {

        loading = Math.min(loading + 1, 100);

        if (progress) {
            progress.style.width = loading + "%";
        }

        if (percent) {
            percent.textContent = loading + "%";
        }

        if (loading >= 100) {
            clearInterval(loader);
        }

    }, 40);

    setTimeout(openWebsite, 8000);

});


// ===== NEXORA MENU CONTROLLER =====


document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const sideMenu = document.getElementById("sideMenu");
    const menuClose = document.getElementById("menuClose");
    const menuOverlay = document.getElementById("menuOverlay");

    if (!menuToggle || !sideMenu || !menuClose || !menuOverlay) return;

    function openMenu() {
        sideMenu.classList.add("active");
        menuOverlay.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    }

    function closeMenu() {
        sideMenu.classList.remove("active");
        menuOverlay.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    menuToggle.addEventListener("click", openMenu);
    menuClose.addEventListener("click", closeMenu);
    menuOverlay.addEventListener("click", closeMenu);

    // Close menu after clicking any navigation link
    sideMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu with Escape key
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

});
