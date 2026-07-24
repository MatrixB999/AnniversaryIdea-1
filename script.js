const container = document.getElementById("heart-container");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.innerHTML = "💗";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    const duration = 3 + Math.random() * 4;
    heart.style.animationDuration = duration + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Create a new heart every 200ms
setInterval(createHeart, 45);


document.addEventListener("mousemove", e => {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.fontSize = "18px";
    sparkle.style.zIndex = "9999";

    document.body.appendChild(sparkle);

    sparkle.animate([
        {
            transform:"translateY(0) scale(1)",
            opacity:1
        },
        {
            transform:"translateY(-20px) scale(0)",
            opacity:0
        }
    ],{
        duration:600
    });

    setTimeout(()=>{
        sparkle.remove();
    },600);

});

const weddingDate = new Date(2018, 9, 20, 0, 0, 0);
// October 20, 2018 at midnight

function updateCounter() {

    const now = new Date();

    // Total difference in milliseconds
    const difference = now - weddingDate;


    // Years, months, days
    let years = now.getFullYear() - weddingDate.getFullYear();
    let months = now.getMonth() - weddingDate.getMonth();
    let days = now.getDate() - weddingDate.getDate();


    if (days < 0) {
        months--;

        const previousMonth = new Date(
            now.getFullYear(),
            now.getMonth(),
            0
        ).getDate();

        days += previousMonth;
    }


    if (months < 0) {
        years--;
        months += 12;
    }


    // Time
    const totalSeconds = Math.floor(difference / 1000);

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;


    // Display
    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}


// update every second
updateCounter();
setInterval(updateCounter, 1000);

const landing = document.getElementById("landing-page");
const content = document.getElementById("main-content");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("click", () => {
    landing.style.display = "none";
    content.style.display = "block";
});

function moveNoButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);