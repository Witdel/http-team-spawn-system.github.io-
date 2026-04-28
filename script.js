// 🍃 generate sakura
const sakura = document.querySelector(".sakura");

for (let i = 0; i < 20; i++) {
  const leaf = document.createElement("span");
  leaf.style.left = Math.random() * 100 + "vw";
  leaf.style.animationDuration = (5 + Math.random() * 5) + "s";
  leaf.style.opacity = Math.random();
  sakura.appendChild(leaf);
}

// 🎯 reveal
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// 📋 copy
function copyCode(btn) {
  const code = document.getElementById("code").textContent;

  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = "✓";
    setTimeout(() => btn.textContent = "Copy", 1500);
  });
}