// ===== NEXORA INTRO CONTROLLER =====

document.addEventListener("DOMContentLoaded", () => {
    const intro = document.querySelector(".intro-screen");

    if (!intro) return;

    const alreadyShown = sessionStorage.getItem("nexoraIntroShown");

    if (alreadyShown) {
        intro.remove();
        return;
    }

    sessionStorage.setItem("nexoraIntroShown", "yes");

    setTimeout(() => {
        intro.classList.add("intro-hide");

        setTimeout(() => {
            intro.remove();
        }, 900);

    }, 4000);
});
