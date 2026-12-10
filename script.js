
// ===== NEXORA INTRO CONTROLLER =====

document.addEventListener("DOMContentLoaded", () => {
    const intro = document.querySelector(".intro-screen");

    if (!intro) return;

    if (sessionStorage.getItem("nexoraIntroShown")) {
        intro.remove();
        return;
    }

    setTimeout(() => {
        intro.classList.add("intro-boom");

        setTimeout(() => {
            intro.classList.add("intro-hide");

            setTimeout(() => {
                intro.remove();
                sessionStorage.setItem("nexoraIntroShown", "yes");
            }, 900);

        }, 800);

    }, 4000);
});
