function start() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");

  createFlowers();
  createButterflies();
  createLights();
}

// 🌸 bunga
function createFlowers() {
  const garden = document.querySelector(".garden");

  setInterval(() => {
    const flower = document.createElement("div");
    flower.className = "flower";

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.animationDuration = (3 + Math.random() * 5) + "s";

    garden.appendChild(flower);

    setTimeout(() => flower.remove(), 8000);
  }, 300);
}

// 🦋 kupu-kupu
function createButterflies() {
  const garden = document.querySelector(".garden");

  for (let i = 0; i < 5; i++) {
    const b = document.createElement("div");
    b.className = "butterfly";
    b.innerHTML = "🦋";

    b.style.top = Math.random() * 80 + "vh";
    b.style.animationDuration = (8 + Math.random() * 5) + "s";

    garden.appendChild(b);
  }
}

// ✨ lampu kelap-kelip
function createLights() {
  const garden = document.querySelector(".garden");

  for (let i = 0; i < 50; i++) {
    const light = document.createElement("div");
    light.className = "light";

    light.style.left = Math.random() * 100 + "vw";
    light.style.top = Math.random() * 100 + "vh";

    garden.appendChild(light);
  }
}
