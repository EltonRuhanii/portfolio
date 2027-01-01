const copyButton = document.querySelector(".copy-email");
const today = new Date();
const month = today.getMonth();
const day = today.getDate();
const isHomepage = document.querySelector(".hero");
const storageKey = "newYear" + today.getFullYear();
const alreadySeen = localStorage.getItem(storageKey);

copyButton.addEventListener("click", function () {
  navigator.clipboard.writeText("eltonruhani02@gmail.com");
  copyButton.textContent = "Copied!";
  setTimeout(() => {
    copyButton.textContent = "Copy email"
  }, 1000);
});

if (isHomepage && !alreadySeen && month === 0 && day <= 10) {
  localStorage.setItem(storageKey, "yes");
  const end = Date.now() + 5000; // run for 5 seconds
  const fireworks = setInterval(function () {
    if (Date.now() > end) {
      clearInterval(fireworks); // stop
      return;
    }
    confetti({
      particleCount: 40,
      spread: 360,
      startVelocity: 30,
      origin: { x: Math.random(), y: Math.random() - 0.2 }
    });
  }, 250);

  const popup = document.createElement("div");
  popup.classList.add("new-year-popup");
  popup.textContent = "🎆 Happy New Year! 🎆";
  document.body.append(popup);
  setTimeout(() => {
    popup.remove();
  }, 5000);
}

const currentYear = new Date().getFullYear()
const yearSpan = document.querySelector(".year")
yearSpan.textContent = currentYear

const skills = ["Swift", "SwiftUI", "HTML", "CSS", "JavaScript", "Git"];
const skillsList = document.querySelector(".skills");

function createSkill(name) {
  const item = document.createElement("li");
  item.classList.add("skill");
  item.textContent = name;
  return item;
}

if (skillsList) {
  for (const skill of skills) {
    skillsList.append(createSkill(skill));
  }
}

const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector("nav ul");

menuToggle.addEventListener("click", function () {
  navList.classList.toggle("open");
});