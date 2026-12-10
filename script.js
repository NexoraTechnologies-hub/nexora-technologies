
// ===== NEXORA INTRO CONTROLLER =====

document.addEventListener("DOMContentLoaded", () => {
    const intro = document.querySelector(".intro-screen");

    if (!intro) return;

    if (sessionStorage.getItem("nexoraIntroShown")) {
        intro.remove();
        return;
    }

    const progress = document.querySelector(".loader-progress");
    const percent = document.querySelector("#loading-percent");

    let loading = 0;

    const loader = setInterval(() => {
        loading++;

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

    setTimeout(() => {
        intro.classList.add("intro-boom");
        intro.classList.add("intro-carry");

        setTimeout(() => {
            intro.classList.add("intro-hide");

            setTimeout(() => {
                intro.remove();
                sessionStorage.setItem("nexoraIntroShown", "yes");
            }, 900);

    }, 2800);

    }, 4000);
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
/* INTRO BUTTERFLY */
.intro-content {
    position: relative;
}

.intro-butterfly {
    position: absolute;
    top: 25%;
    left: 50%;
    font-size: 32px;
    opacity: 0;
    z-index: 20;
    pointer-events: none;
    transform: translate(-50%, -50%);
}
