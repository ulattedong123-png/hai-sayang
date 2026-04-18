let mode = "username";

function setMode(m) {
  mode = m;

  document.getElementById("input").placeholder =
    m === "username" ? "Enter username..." :
    m === "name" ? "Enter full name..." :
    "Enter phone (628xxx)";
}

function createCard(name, url, icon) {
  return `
    <div class="card">
      <div class="icon"><i class="${icon}"></i></div>
      <h3>${name}</h3>
      <a href="${url}" target="_blank">Open</a>
    </div>
  `;
}

function runSearch() {
  const input = document.getElementById("input").value;
  const result = document.getElementById("result");

  result.innerHTML = "";

  if (mode === "username") {
    const data = [
      ["Instagram", `https://instagram.com/${input}`, "fab fa-instagram"],
      ["TikTok", `https://tiktok.com/@${input}`, "fab fa-tiktok"],
      ["GitHub", `https://github.com/${input}`, "fab fa-github"],
      ["Reddit", `https://reddit.com/user/${input}`, "fab fa-reddit"],
      ["Twitter", `https://twitter.com/${input}`, "fab fa-twitter"]
    ];

    data.forEach(d => result.innerHTML += createCard(...d));
  }

  else if (mode === "name") {
    const data = [
      ["Google", `https://google.com/search?q=${input}`, "fa fa-search"],
      ["LinkedIn", `https://google.com/search?q=${input}+linkedin`, "fab fa-linkedin"],
      ["Facebook", `https://google.com/search?q=${input}+facebook`, "fab fa-facebook"],
      ["Instagram", `https://google.com/search?q=${input}+instagram`, "fab fa-instagram"]
    ];

    data.forEach(d => result.innerHTML += createCard(...d));
  }

  else if (mode === "phone") {
    const data = [
      ["Google", `https://google.com/search?q=${input}`, "fa fa-search"],
      ["WhatsApp", `https://wa.me/${input}`, "fab fa-whatsapp"],
      ["Truecaller", `https://google.com/search?q=${input}+truecaller`, "fa fa-phone"],
      ["Telegram", `https://google.com/search?q=${input}+telegram`, "fab fa-telegram"]
    ];

    data.forEach(d => result.innerHTML += createCard(...d));
  }
}
