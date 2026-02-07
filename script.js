const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const backBtn = document.getElementById("backBtn");

const main = document.getElementById("main");
const congrats = document.getElementById("congrats");

let yesScale = 1;

// NO button makes YES grow
noBtn.addEventListener("click", () => {
  yesScale += 0.15;
  yesBtn.style.transform = `scale(${yesScale})`;

  // little shake effect
  noBtn.style.transform = "translateX(-5px)";
  setTimeout(() => {
    noBtn.style.transform = "translateX(5px)";
  }, 100);
  setTimeout(() => {
    noBtn.style.transform = "translateX(0)";
  }, 200);
});

// YES button switches screen
yesBtn.addEventListener("click", () => {
  main.classList.remove("active");
  congrats.classList.add("active");
});

// BACK button
backBtn.addEventListener("click", () => {
  congrats.classList.remove("active");
  main.classList.add("active");
  yesScale = 1;
  yesBtn.style.transform = "scale(1)";
});

// FLOATING HEARTS
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 4 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 400);
