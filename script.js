// ===== NEXORA INTRO CONTROLLER =====

document.addEventListener("DOMContentLoaded", () => {
    const intro = document.querySelector(".intro-screen");

    if (!intro) return;

    if (sessionStorage.getItem("nexoraIntroShown")) {
        intro.remove();
        return;
    }

    sessionStorage.setItem("nexoraIntroShown", "yes");

    setTimeout(() => {
        intro.classList.add("intro-boom");

        setTimeout(() => {
            intro.classList.add("intro-hide");

            setTimeout(() => {
                intro.remove();
            }, 900);

        }, 800);

    }, 4000);
});
/* ===== NEXORA ENERGY SHOCKWAVE ===== */

.intro-screen::after {
    content: "";
    position: absolute;
    width: 100px;
    height: 100px;
    border: 3px solid #00c6ff;
    border-radius: 50%;
    opacity: 0;
    box-shadow:
        0 0 25px #00c6ff,
        0 0 50px #7b2ff7,
        inset 0 0 25px #ff4ecd;
    pointer-events: none;
}

.intro-screen.intro-boom::after {
    animation: energyShockwave 0.8s ease-out forwards;
}

@keyframes energyShockwave {
    0% {
        transform: scale(0.5);
        opacity: 1;
    }

    100% {
        transform: scale(12);
        opacity: 0;
    }
}
