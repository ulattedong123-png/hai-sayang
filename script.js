function checkUsername() {
  const username = document.getElementById("username").value;
  const result = document.getElementById("result");

  result.innerHTML = "";

  const sites = [
    { name: "Instagram", url: "https://instagram.com/" + username },
    { name: "TikTok", url: "https://tiktok.com/@" + username },
    { name: "GitHub", url: "https://github.com/" + username },
    { name: "Reddit", url: "https://reddit.com/user/" + username }
  ];

  sites.forEach(site => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${site.name}</h3>
      <a href="${site.url}" target="_blank">${site.url}</a>
      <div class="status">Click to check</div>
    `;

    result.appendChild(card);
  });
}
