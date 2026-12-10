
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

        setTimeout(() => {
            intro.classList.add("intro-hide");

            setTimeout(() => {
                intro.remove();
                sessionStorage.setItem("nexoraIntroShown", "yes");
            }, 900);

        }, 800);

    }, 4000);
});
