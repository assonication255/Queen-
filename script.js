const character = document.getElementById("character");
const exploreBtn = document.getElementById("exploreBtn");


// Character mouse movement

document.addEventListener("mousemove", (event) => {

    const x = (window.innerWidth / 2 - event.clientX) / 30;
    const y = (window.innerHeight / 2 - event.clientY) / 30;

    character.style.transform =
        `translate(${x}px, ${y}px)`;
});


// Explore button

exploreBtn.addEventListener("click", () => {

    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });

});


// Create particles

const particleContainer =
    document.querySelector(".particles");

function createParticle() {

    const particle =
        document.createElement("span");

    particle.style.position = "fixed";

    particle.style.width = "5px";
    particle.style.height = "5px";

    particle.style.borderRadius = "50%";

    particle.style.background = "white";

    particle.style.left =
        Math.random() * 100 + "vw";

    particle.style.top =
        Math.random() * 100 + "vh";

    particle.style.pointerEvents = "none";

    particle.style.opacity = Math.random();

    particle.style.animation =
        "particleMove 5s linear forwards";

    particleContainer.appendChild(particle);


    setTimeout(() => {
        particle.remove();
    }, 5000);
}


setInterval(createParticle, 150);