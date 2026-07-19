// ===== Elements =====
const typing = document.getElementById("typing");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const accepted = document.getElementById("accepted");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const heartsContainer = document.querySelector(".background-hearts");

// ===== Typewriter Effect =====
const text = "I have something special to ask you... ❤️";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 70);
    }
}

typeWriter();

// ===== Floating Hearts =====
function createHeart() {
    const heart = document.createElement("span");

    const emojis = ["❤️","💖","💕","💗","💘"];
    heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 30) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 300);

// ===== No Button Run Away =====
let count = 0;

function moveNoButton() {

    count++;

    const maxX = window.innerWidth - 140;
    const maxY = window.innerHeight - 80;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    if (count == 5) {
        noBtn.innerHTML = "Think Again 🥺";
    }

    if (count == 10) {
        noBtn.innerHTML = "Please ❤️";
    }

    if (count == 15) {
        noBtn.innerHTML = "Impossible 😜";
    }
}

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

// ===== YES Button =====
yesBtn.onclick = () => {

    document.querySelector(".buttons").style.display = "none";

    accepted.style.display = "block";

    for (let j = 0; j < 120; j++) {

        setTimeout(createHeart, j * 40);

    }

    document.body.style.background =
        "linear-gradient(135deg,#ff4f9a,#ff8fc8,#ffd8ea)";
};

// ===== Music Button =====
let playing = false;

musicBtn.onclick = () => {

    if (!playing) {

        music.play();

        musicBtn.innerHTML = "🔊";

        playing = true;

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵";

        playing = false;

    }

};

// ===== Sparkle on Click =====
document.addEventListener("click", function(e){

    for(let k=0;k<8;k++){

        const s=document.createElement("div");

        s.innerHTML="✨";

        s.style.position="fixed";
        s.style.left=e.clientX+"px";
        s.style.top=e.clientY+"px";
        s.style.fontSize=(12+Math.random()*18)+"px";
        s.style.pointerEvents="none";
        s.style.transition="1s";
        s.style.zIndex="9999";

        document.body.appendChild(s);

        setTimeout(()=>{

            s.style.transform=
            `translate(${Math.random()*150-75}px,${Math.random()*150-75}px)`;

            s.style.opacity="0";

        },50);

        setTimeout(()=>{

            s.remove();

        },1000);

    }

});