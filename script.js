
// ===== NEXORA INTRO CONTROLLER =====

document.addEventListener("DOMContentLoaded", () => {

    const intro = document.querySelector(".intro-screen");
    const butterfly = document.getElementById("introButterfly");

    if (!intro) return;

    if (sessionStorage.getItem("nexoraIntroShown")) {
        intro.remove();
        return;
    }

    const progress = document.querySelector(".loader-progress");
    const percent = document.getElementById("loading-percent");

    let loading = 0;
    let introClosed = false;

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

    const loader = setInterval(() => {
        loading = Math.min(loading + 1, 100);

        if (progress) progress.style.width = loading + "%";
        if (percent) percent.textContent = loading + "%";

        if (loading >= 100) {
            clearInterval(loader);
        }
    }, 40);

    if (butterfly) {
        butterfly.addEventListener("click", openWebsite);
    }

    setTimeout(openWebsite, 8000);

});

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
    }

    function closeMenu() {
        sideMenu.classList.remove("active");
        menuOverlay.classList.remove("active");
    }

    menuToggle.addEventListener("click", openMenu);
    menuClose.addEventListener("click", closeMenu);
    menuOverlay.addEventListener("click", closeMenu);
});
/* NEXORA INTRO BUTTERFLY */

.intro-content {
    position: relative;
}

.intro-butterfly {
    position: relative;
    display: inline-block;
    background: transparent;
    border: none;
    font-size: 55px;
    opacity: 1;
    z-index: 50;
    cursor: pointer;
    pointer-events: auto;

    animation:
        butterflyGlow 2s ease-in-out infinite alternate,
        butterflyFloat 3s ease-in-out infinite;
}
// ===== NEXORA BUTTERFLY CLICK =====

document.addEventListener("DOMContentLoaded", () => {

    const butterfly = document.getElementById("introButterfly");
    const intro = document.querySelector(".intro-screen");

    if (!butterfly || !intro) return;

    butterfly.addEventListener("click", () => {

        intro.classList.add("intro-hide");

        setTimeout(() => {
            intro.remove();
            sessionStorage.setItem("nexoraIntroShown", "yes");
        }, 900);

    });

});
